// Packs the theme into dist/kipper-<version>.zip for upload in Ghost Admin
// (Settings > Design > Change theme > Upload theme). Run `npm run zip`.
import {createWriteStream} from 'node:fs';
import {mkdir, readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {ZipArchive} from 'archiver';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const {name, version} = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
const target = path.join(root, 'dist', `${name}-${version}.zip`);

await mkdir(path.dirname(target), {recursive: true});
const output = createWriteStream(target);
const archive = new ZipArchive({zlib: {level: 9}});
archive.pipe(output);
archive.glob('**', {
    cwd: root,
    dot: false,
    ignore: ['node_modules/**', 'dist/**', 'src/**', 'scripts/**', 'docs/**', '*.zip', 'vite.config.js', 'package-lock.json', 'CHANGELOG.md']
});
await archive.finalize();
await new Promise((resolve, reject) => {
    output.on('close', resolve);
    output.on('error', reject);
});
console.log(`Wrote ${path.relative(root, target)} (${(archive.pointer() / 1024).toFixed(0)} KB)`);
