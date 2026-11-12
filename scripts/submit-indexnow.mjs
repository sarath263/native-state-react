const siteUrl = new URL('https://sarath263.github.io/native-state-react/');
const key = process.env.INDEXNOW_KEY;

if (!key || !/^[a-fA-F0-9-]{8,128}$/.test(key)) {
	console.error('Set INDEXNOW_KEY to the same 8–128 character hexadecimal key published on the site.');
	process.exit(1);
}

const sitemapIndexUrl = new URL('sitemap-index.xml', siteUrl);
const sitemapResponse = await fetch(sitemapIndexUrl);

if (!sitemapResponse.ok) {
	throw new Error(`Could not fetch sitemap index (${sitemapResponse.status}): ${sitemapIndexUrl}`);
}

const sitemapIndex = await sitemapResponse.text();
const sitemapUrls = [...sitemapIndex.matchAll(/<loc>(.*?)<\/loc>/gs)].map(([, loc]) =>
	loc.replaceAll('&amp;', '&').trim()
);

if (sitemapUrls.length === 0) {
	throw new Error(`No sitemap files were listed in ${sitemapIndexUrl}`);
}

const pageUrls = new Set();

for (const sitemapUrl of sitemapUrls) {
	const url = new URL(sitemapUrl);
	if (url.origin !== siteUrl.origin || !url.pathname.startsWith(siteUrl.pathname)) {
		throw new Error(`Sitemap URL is outside the configured site: ${sitemapUrl}`);
	}

	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(`Could not fetch sitemap (${response.status}): ${url}`);
	}

	const xml = await response.text();
	for (const [, loc] of xml.matchAll(/<loc>(.*?)<\/loc>/gs)) {
		const pageUrl = new URL(loc.replaceAll('&amp;', '&').trim());
		if (pageUrl.origin !== siteUrl.origin || !pageUrl.pathname.startsWith(siteUrl.pathname)) {
			throw new Error(`Page URL is outside the configured site: ${pageUrl}`);
		}
		pageUrls.add(pageUrl.href);
	}
}

if (pageUrls.size === 0) {
	throw new Error('The sitemap did not contain any page URLs to submit.');
}

const keyLocation = new URL(`${key}.txt`, siteUrl).href;
const urls = [...pageUrls];

for (let offset = 0; offset < urls.length; offset += 10_000) {
	const batch = urls.slice(offset, offset + 10_000);
	const response = await fetch('https://api.indexnow.org/indexnow', {
		method: 'POST',
		headers: { 'content-type': 'application/json; charset=utf-8' },
		body: JSON.stringify({
			host: siteUrl.hostname,
			key,
			keyLocation,
			urlList: batch,
		}),
	});

	if (response.status !== 200 && response.status !== 202) {
		const details = await response.text();
		throw new Error(`IndexNow rejected the submission (${response.status}): ${details}`);
	}

	console.log(`IndexNow accepted ${batch.length} site URLs (HTTP ${response.status}).`);
}
