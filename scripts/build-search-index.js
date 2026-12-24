const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'web', 'search-index.json');
const SKIP_DIRS = new Set(['.git', '.github', 'node_modules']);

function walk(dir, files = []) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            if (!SKIP_DIRS.has(entry.name)) walk(full, files);
        } else if (entry.name.toLowerCase().endsWith('.md')) {
            files.push(path.relative(ROOT, full).split(path.sep).join('/'));
        }
    }
    return files;
}

function parse(markdown, file) {
    const results = [];
    const text = markdown
        .replace(/```[\s\S]*?```/g, '')
        .replace(/~~~[\s\S]*?~~~/g, '')
        .replace(/<li\b[^>]*>/gi, '\n')
        .replace(/<\/li>/gi, '\n')
        .replace(/<[^>]+>/g, ' ');

    for (const line of text.split(/\r?\n/)) {
        const cleaned = line.replace(/^\s*[-*+]\s+/, '').trim();
        const match = cleaned.match(/^(#{1,3})\s+(.+?)\s*$/);
        if (!match) continue;

        const title = match[2]
          .replace(/\s+#+\s*$/, '')
          .replace(/\s*\{:?\s*#[A-Za-z][\w-]*\}\s*$/, '')
          .trim();

        const bare = title.replace(/^[\s*_`\[]+/, '');
        if (!title || /\bexamples?\b/i.test(title)) continue;
        if (/combo/i.test(title)) continue;
        if (/^definition\b/i.test(bare)) continue;
        results.push({ file, title, level: match[1].length });
    }
    return results;
}

const OUT_NAMES = path.join(ROOT, 'web', 'name-index.json');
const FULL_LINK = /^\[([^\]]+)\]\(\s*([^)\s]+)(?:\s+"[^"]*")?\s*\)$/;

function cleanName(text) {
  return text
    .replace(/\\([\\`*_{}\[\]()#+\-.!|$])/g, '$1')
    .replace(/\$\$[\s\S]*?\$\$/g, '')
    .replace(/\$[^$\n]*\$/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/`(.*?)`/g, '$1')
    .replace(/\(\s*\)/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function resolveHref(fromFile, href) {
  if (!href || /^(https?:|mailto:|#)/i.test(href) || href.includes('#')) return null;
  let rel = href;
  try { rel = decodeURI(rel); } catch (e) {}
  if (!/\.md$/i.test(rel)) return null;

  let full = rel;
  if (!rel.startsWith('/')) {
    const dir = path.posix.dirname(fromFile);
    full = (dir === '.' ? '' : dir + '/') + rel;
  }
  const resolved = [];
  full.split('/').forEach((s) => {
    if (s === '..') resolved.pop();
    else if (s !== '.' && s !== '') resolved.push(s);
  });
  return resolved.join('/');
}

function parseLinkHeadings(markdown) {
  const results = [];
  const text = markdown
    .replace(/```[\s\S]*?```/g, '')
    .replace(/~~~[\s\S]*?~~~/g, '')
    .replace(/<li\b[^>]*>/gi, '\n')
    .replace(/<\/li>/gi, '\n')
    .replace(/<[^>]+>/g, ' ');

  for (const line of text.split(/\r?\n/)) {
    const cleaned = line.replace(/^\s*[-*+]\s+/, '').trim();
    const m = cleaned.match(/^#{1,6}\s+(.+?)\s*$/);
    if (!m) continue;
    const title = m[1]
      .replace(/\s+#+\s*$/, '')
      .replace(/\s*\{:?\s*#[A-Za-z][\w-]*\}\s*$/, '')
      .trim();
    const link = title.match(FULL_LINK);
    if (link) results.push({ text: cleanName(link[1]), href: link[2] });
  }
  return results;
}

const files = walk(ROOT).filter((f) => !f.startsWith('web/')).sort();
const fileMap = new Map(files.map((f) => [f.toLowerCase(), f]));
const sources = new Map(
  files.map((f) => [f, fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^\uFEFF/, '')])
);

const index = files.flatMap((f) => [{ file: f, title: '', level: 0 }, ...parse(sources.get(f), f)]);

function findParentMain(file) {
  const dirs = file.split('/');
  const base = dirs.pop();
  if (!dirs.length) return null;
  if (base.toLowerCase() === dirs[dirs.length - 1].toLowerCase() + '.md') dirs.pop();
  while (dirs.length) {
    const hit = fileMap.get((dirs.join('/') + '/' + dirs[dirs.length - 1] + '.md').toLowerCase());
    if (hit) return hit;
    dirs.pop();
  }
  return null;
}

const linkCache = new Map();
function linkHeadingsOf(file) {
  if (!linkCache.has(file)) linkCache.set(file, parseLinkHeadings(sources.get(file)));
  return linkCache.get(file);
}

const names = {};
files.forEach((f) => {
  const parent = findParentMain(f);
  if (!parent) return;
  for (const h of linkHeadingsOf(parent)) {
    if (!h.text) continue;
    const target = resolveHref(parent, h.href);
    if (target && target.toLowerCase() === f.toLowerCase()) {
      names[f.toLowerCase()] = h.text;   // 取第一個
      break;
    }
  }
});

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(index));
fs.writeFileSync(OUT_NAMES, JSON.stringify(names));
console.log(`Wrote ${index.length - files.length} headings to ${path.relative(ROOT, OUT)}`);
console.log(`Wrote ${Object.keys(names).length} names to ${path.relative(ROOT, OUT_NAMES)}`);
