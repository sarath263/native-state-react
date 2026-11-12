// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
	site: 'https://sarath263.github.io',
	base: '/native-state-react',
	integrations: [
		sitemap(),
		starlight({
			title: 'native-state-react',
			description:
				'Clear, practical documentation for native-state-react, a tiny global state library for React.',
			favicon: '/favicon.svg',
			customCss: ['./src/styles/custom.css'],
			head: [
				{
					tag: 'meta',
					attrs: {
						name: 'robots',
						content: 'index, follow, max-image-preview:large',
					},
				},
				{
					tag: 'meta',
					attrs: {
						property: 'og:image',
						content: 'https://sarath263.github.io/native-state-react/social-card.png',
					},
				},
				{
					tag: 'meta',
					attrs: {
						property: 'og:image:width',
						content: '1200',
					},
				},
				{
					tag: 'meta',
					attrs: {
						property: 'og:image:height',
						content: '630',
					},
				},
				{
					tag: 'meta',
					attrs: {
						property: 'og:image:alt',
						content: 'native-state-react — shared React state, without a state framework.',
					},
				},
				{
					tag: 'meta',
					attrs: {
						name: 'twitter:image',
						content: 'https://sarath263.github.io/native-state-react/social-card.png',
					},
				},
			],
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/sarath263/native-state',
				},
				{
					icon: 'npm',
					label: 'npm',
					href: 'https://www.npmjs.com/package/native-state-react',
				},
			],
			sidebar: [
				{
					label: 'Start here',
					items: [
						{ label: 'Overview', slug: 'index' },
						{ label: 'Get started', slug: 'getting-started' },
					],
				},
				{
					label: 'Guides',
					items: [
						{ label: 'State paths', slug: 'guides/state-paths' },
						{ label: 'Read and write state', slug: 'guides/read-and-write' },
						{ label: 'Choose a selector', slug: 'guides/selectors' },
						{ label: 'React Native', slug: 'guides/react-native' },
					],
				},
				{
					label: 'Reference',
					items: [
						{ label: 'API reference', slug: 'reference/api' },
						{ label: 'Behavior and limitations', slug: 'reference/behavior' },
						{ label: 'Troubleshooting', slug: 'reference/troubleshooting' },
					],
				},
			],
		}),
	],
});
