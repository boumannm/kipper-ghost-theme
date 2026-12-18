// Lists translation keys used in templates that are missing from a locale file,
// and keys in a locale file that no template uses. Usage: node scripts/check-locales.mjs
import {readFile, readdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const skip = new Set(['node_modules', '.git', 'assets', 'src', 'docs']);

async function templates(dir) {
    const out = [];
    for (const entry of await readdir(dir, {withFileTypes: true})) {
        if (skip.has(entry.name)) continue;
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) out.push(...await templates(full));
        else if (entry.name.endsWith('.hbs')) out.push(full);
    }
    return out;
}

const used = new Set();
for (const file of await templates(root)) {
    const text = await readFile(file, 'utf8');
    for (const match of text.matchAll(/(?:\{\{|\()t "((?:[^"\\]|\\.)*)"/g)) {
        used.add(match[1]);
    }
}

let problems = 0;
for (const file of (await readdir(path.join(root, 'locales'))).filter(f => f.endsWith('.json'))) {
    const keys = new Set(Object.keys(JSON.parse(await readFile(path.join(root, 'locales', file), 'utf8'))));
    const missing = [...used].filter(k => !keys.has(k));
    const unused = [...keys].filter(k => !used.has(k));
    problems += missing.length;
    console.log(`${file}: ${missing.length} missing, ${unused.length} unused`);
    missing.forEach(k => console.log(`  missing: ${k}`));
    unused.forEach(k => console.log(`  unused:  ${k}`));
}
process.exitCode = problems ? 1 : 0;
