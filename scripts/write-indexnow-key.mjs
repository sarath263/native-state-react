import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const key = process.env.INDEXNOW_KEY;

if (!key || !/^[a-fA-F0-9-]{8,128}$/.test(key)) {
	console.error('Set INDEXNOW_KEY to an 8–128 character hexadecimal key before building.');
	process.exit(1);
}

const keyFile = resolve('public', `${key}.txt`);
await writeFile(keyFile, `${key}\n`, 'utf8');
console.log(`Created the IndexNow verification file: public/${key}.txt`);
