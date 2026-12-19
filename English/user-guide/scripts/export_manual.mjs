#!/usr/bin/env node
/**
 * Zero-dependency 3-in-1 exporter for user-guide manuals.
 * Converts a Markdown manual (with optional relative screenshots) into:
 *   - a standalone, styled HTML online manual (images embedded as base64 by default)
 *   - a print-ready A4 PDF via headless Chrome or Edge
 *
 * Usage:
 *   node export_manual.mjs <path-to-markdown-file> [--formats html,pdf] [--lang de|en] [--no-embed]
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const LOCALES = {
  de: {
    htmlLang: 'de',
    tocTitle: 'Inhalt',
    tocAriaLabel: 'Inhaltsverzeichnis',
    updatedLabel: 'Stand',
    dateLocale: 'de-DE',
  },
  en: {
    htmlLang: 'en',
    tocTitle: 'Contents',
    tocAriaLabel: 'Table of contents',
    updatedLabel: 'Updated',
    dateLocale: 'en-US',
  },
};

const MIME_BY_EXT = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
};

function parseArgs(argv) {
  const args = argv.slice(2);
  let inputFile = null;
  let formats = ['html', 'pdf'];
  let embedImages = true;
  let lang = 'de';

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--no-embed') {
      embedImages = false;
    } else if (arg === '--formats') {
      const value = args[++i];
      if (!value) {
        throw new Error('Option --formats requires a comma-separated value (e.g. html,pdf).');
      }
      formats = value
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
    } else if (arg.startsWith('--formats=')) {
      formats = arg
        .slice('--formats='.length)
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
    } else if (arg === '--lang') {
      const value = args[++i];
      if (!value) {
        throw new Error('Option --lang requires "de" or "en".');
      }
      lang = value.trim().toLowerCase();
    } else if (arg.startsWith('--lang=')) {
      lang = arg.slice('--lang='.length).trim().toLowerCase();
    } else if (arg.startsWith('--')) {
      throw new Error(`Unknown option: ${arg}`);
    } else if (!inputFile) {
      inputFile = arg;
    } else {
      throw new Error(`Unexpected extra argument: ${arg}`);
    }
  }

  if (!inputFile) {
    throw new Error('Usage: node export_manual.mjs <path-to-markdown-file> [--formats html,pdf] [--lang de|en] [--no-embed]');
  }

  if (!Object.hasOwn(LOCALES, lang)) {
    throw new Error(`Unsupported language "${lang}". Allowed values: de, en.`);
  }

  const validFormats = new Set(['html', 'pdf']);
  const uniqueFormats = [...new Set(formats)].filter((f) => f !== 'md');
  for (const f of uniqueFormats) {
    if (!validFormats.has(f)) {
      throw new Error(`Unsupported format "${f}". Allowed formats: html, pdf.`);
    }
  }
  if (uniqueFormats.length === 0) {
    throw new Error('No output formats selected. Use --formats html,pdf, html, or pdf.');
  }

  return { inputFile, formats: uniqueFormats, embedImages, lang };
}

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function slugify(text) {
  const plain = String(text)
    .replace(/[*_`~]/g, '')
    .replace(/<[^>]+>/g, '')
    .trim()
    .toLowerCase();

  return (
    plain
      .replace(/ä/g, 'ae')
      .replace(/ö/g, 'oe')
      .replace(/ü/g, 'ue')
      .replace(/ß/g, 'ss')
      .replace(/[^\p{L}\p{N}]+/gu, '-')
      .replace(/^-+|-+$/g, '') || 'abschnitt'
  );
}

function sanitizeUrl(rawUrl) {
  const trimmed = rawUrl.trim();
  if (/^(javascript|vbscript):/i.test(trimmed)) {
    return '#';
  }
  return trimmed;
}

function resolveImageSrc(src, baseDir, embedImages) {
  const trimmed = src.trim();
  if (!embedImages) {
    return escapeHtml(sanitizeUrl(trimmed));
  }
  if (/^(data:|https?:|file:)/i.test(trimmed)) {
    return escapeHtml(trimmed);
  }
  const cleanRel = trimmed.split('#')[0].split('?')[0];
  const absolutePath = path.resolve(baseDir, decodeURIComponent(cleanRel));
  if (!fs.existsSync(absolutePath)) {
    console.warn(`Warnung: Bild nicht gefunden: ${absolutePath}`);
    return escapeHtml(trimmed);
  }
  const ext = path.extname(absolutePath).toLowerCase();
  const mime = MIME_BY_EXT[ext] || 'application/octet-stream';
  const base64 = fs.readFileSync(absolutePath).toString('base64');
  return `data:${mime};base64,${base64}`;
}

function parseInline(text, baseDir, embedImages) {
  // Extract code spans and links/images with placeholders to avoid double-processing.
  const tokens = [];
  const stash = (html) => {
    const id = tokens.length;
    tokens.push(html);
    return `\u0000TOK${id}\u0000`;
  };

  let out = String(text);

  // Inline code: `code`
  out = out.replace(/`([^`]+)`/g, (_, code) => stash(`<code>${escapeHtml(code)}</code>`));

  // Inline images: ![alt](src)
  out = out.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, rawSrc) => {
    const src = resolveImageSrc(rawSrc, baseDir, embedImages);
    return stash(`<img class="inline-img" src="${src}" alt="${escapeHtml(alt)}">`);
  });

  // Links: [label](url)
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, rawUrl) => {
    const href = escapeHtml(sanitizeUrl(rawUrl));
    const safeLabel = escapeHtml(label);
    const isExternal = /^https?:/i.test(rawUrl.trim());
    const extra = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    return stash(`<a href="${href}"${extra}>${safeLabel}</a>`);
  });

  // Escape remaining plain text
  out = escapeHtml(out);

  // Bold (**text** or __text__)
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/__([^_]+)__/g, '<strong>$1</strong>');

  // Italic (*text* or _text_)
  out = out.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em>$1</em>');
  out = out.replace(/(?<!_)_([^_]+)_(?!_)/g, '<em>$1</em>');

  // Restore tokens
  out = out.replace(/\u0000TOK(\d+)\u0000/g, (_, id) => tokens[Number(id)]);
  return out;
}

function splitTableRow(line) {
  let trimmed = line.trim();
  if (trimmed.startsWith('|')) trimmed = trimmed.slice(1);
  if (trimmed.endsWith('|')) trimmed = trimmed.slice(0, -1);
  return trimmed.split('|').map((cell) => cell.trim());
}

function isTableSeparator(line) {
  const trimmed = line.trim();
  if (!trimmed.includes('-')) return false;
  const cells = splitTableRow(trimmed);
  return cells.length > 0 && cells.every((c) => /^:?-{3,}:?$/.test(c));
}

function isStandaloneImage(line) {
  return /^!\[([^\]]*)\]\(([^)]+)\)\s*$/.exec(line.trim());
}

function isHorizontalRule(line) {
  return /^\s*(?:---+|\*\*\*+|___+)\s*$/.test(line);
}

function convertMarkdownToHtml(markdown, baseDir, embedImages, locale) {
  const lines = markdown.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  const htmlParts = [];
  const h2Entries = [];
  const usedSlugs = new Map();
  let documentTitle = '';

  const nextSlug = (text) => {
    const base = slugify(text);
    const count = usedSlugs.get(base) || 0;
    usedSlugs.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };

  let i = 0;
  let paragraphLines = [];

  const flushParagraph = () => {
    if (paragraphLines.length === 0) return;
    const joined = paragraphLines.map((l) => l.trim()).join(' ');
    htmlParts.push(`<p>${parseInline(joined, baseDir, embedImages)}</p>`);
    paragraphLines = [];
  };

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Blank line
    if (trimmed === '') {
      flushParagraph();
      i += 1;
      continue;
    }

    // Fenced code block
    const fenceMatch = /^(`{3,}|~{3,})(.*)$/.exec(trimmed);
    if (fenceMatch) {
      flushParagraph();
      const fence = fenceMatch[1];
      const lang = fenceMatch[2].trim();
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith(fence)) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1; // skip closing fence
      const cls = lang ? ` class="language-${escapeHtml(lang)}"` : '';
      htmlParts.push(`<pre><code${cls}>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
      continue;
    }

    // Horizontal rule
    if (isHorizontalRule(line)) {
      flushParagraph();
      htmlParts.push('<hr>');
      i += 1;
      continue;
    }

    // Heading (# .. ####)
    const headingMatch = /^(#{1,4})\s+(.+?)\s*#*\s*$/.exec(trimmed);
    if (headingMatch) {
      flushParagraph();
      const level = headingMatch[1].length;
      const rawText = headingMatch[2].trim();
      const id = nextSlug(rawText);
      const rendered = parseInline(rawText, baseDir, embedImages);
      if (level === 1 && !documentTitle) {
        documentTitle = rawText.replace(/[*_`]/g, '').trim();
      }
      if (level === 2) {
        h2Entries.push({ id, label: rawText.replace(/[*_`]/g, '').trim() });
      }
      htmlParts.push(`<h${level} id="${id}">${rendered}</h${level}>`);
      i += 1;
      continue;
    }

    // Standalone image -> figure + figcaption
    const imgMatch = isStandaloneImage(line);
    if (imgMatch) {
      flushParagraph();
      const alt = imgMatch[1].trim();
      const src = resolveImageSrc(imgMatch[2], baseDir, embedImages);
      const captionHtml = alt ? `<figcaption>${escapeHtml(alt)}</figcaption>` : '';
      htmlParts.push(`<figure class="screenshot"><img src="${src}" alt="${escapeHtml(alt)}" loading="lazy">${captionHtml}</figure>`);
      i += 1;
      continue;
    }

    // Blockquote
    if (/^>\s?/.test(trimmed)) {
      flushParagraph();
      const quoteLines = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      const quoteHtml = quoteLines
        .filter((l) => l !== '')
        .map((l) => `<p>${parseInline(l, baseDir, embedImages)}</p>`)
        .join('\n');
      htmlParts.push(`<blockquote class="callout">${quoteHtml}</blockquote>`);
      continue;
    }

    // Table (header + separator row)
    if (trimmed.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      flushParagraph();
      const headers = splitTableRow(line);
      const alignRow = splitTableRow(lines[i + 1]).map((c) => {
        if (c.startsWith(':') && c.endsWith(':')) return 'center';
        if (c.endsWith(':')) return 'right';
        return 'left';
      });
      i += 2;
      const bodyRows = [];
      while (i < lines.length && lines[i].trim() !== '' && lines[i].trim().includes('|')) {
        bodyRows.push(splitTableRow(lines[i]));
        i += 1;
      }
      const thead = headers
        .map((cell, idx) => `<th style="text-align:${alignRow[idx] || 'left'}">${parseInline(cell, baseDir, embedImages)}</th>`)
        .join('');
      const tbody = bodyRows
        .map(
          (row) =>
            `<tr>${headers
              .map((_, idx) => `<td style="text-align:${alignRow[idx] || 'left'}">${parseInline(row[idx] || '', baseDir, embedImages)}</td>`)
              .join('')}</tr>`,
        )
        .join('\n');
      htmlParts.push(`<div class="table-wrap"><table><thead><tr>${thead}</tr></thead><tbody>${tbody}</tbody></table></div>`);
      continue;
    }

    // Lists (unordered & ordered, including indented images/continuations)
    const ulMatch = /^[-*+]\s+(.+)$/.exec(trimmed);
    const olMatch = /^(\d+)\.\s+(.+)$/.exec(trimmed);
    if (ulMatch || olMatch) {
      flushParagraph();
      const isOrdered = Boolean(olMatch);
      const tag = isOrdered ? 'ol' : 'ul';
      const itemRegex = isOrdered ? /^\d+\.\s+(.+)$/ : /^[-*+]\s+(.+)$/;
      const items = [];

      while (i < lines.length) {
        const current = lines[i];
        const curTrim = current.trim();
        const match = itemRegex.exec(curTrim);
        if (match) {
          items.push({ text: match[1], extras: [] });
          i += 1;
          continue;
        }
        // Allow indented continuation lines or standalone screenshots inside a list item
        if (curTrim !== '' && items.length > 0 && (/^\s{2,}/.test(current) || isStandaloneImage(current))) {
          items[items.length - 1].extras.push(curTrim);
          i += 1;
          continue;
        }
        // Allow a single blank line before the next item or indented screenshot
        if (curTrim === '' && i + 1 < lines.length) {
          const next = lines[i + 1];
          const nextTrim = next.trim();
          if (itemRegex.test(nextTrim) || (items.length > 0 && (/^\s{2,}/.test(next) || isStandaloneImage(next)))) {
            i += 1;
            continue;
          }
        }
        break;
      }

      const itemsHtml = items
        .map((item) => {
          const parts = [`<div class="li-text">${parseInline(item.text, baseDir, embedImages)}</div>`];
          for (const extra of item.extras) {
            const extraImg = isStandaloneImage(extra);
            if (extraImg) {
              const alt = extraImg[1].trim();
              const src = resolveImageSrc(extraImg[2], baseDir, embedImages);
              const captionHtml = alt ? `<figcaption>${escapeHtml(alt)}</figcaption>` : '';
              parts.push(`<figure class="screenshot"><img src="${src}" alt="${escapeHtml(alt)}" loading="lazy">${captionHtml}</figure>`);
            } else {
              parts.push(`<p class="li-extra">${parseInline(extra, baseDir, embedImages)}</p>`);
            }
          }
          return `<li>${parts.join('\n')}</li>`;
        })
        .join('\n');

      htmlParts.push(`<${tag}>\n${itemsHtml}\n</${tag}>`);
      continue;
    }

    // Default: accumulate paragraph text
    paragraphLines.push(line);
    i += 1;
  }

  flushParagraph();

  let tocHtml = '';
  if (h2Entries.length >= 2) {
    const links = h2Entries
      .map((entry) => `<li><a href="#${escapeHtml(entry.id)}">${escapeHtml(entry.label)}</a></li>`)
      .join('\n');
    tocHtml = `<nav class="toc" aria-label="${escapeHtml(locale.tocAriaLabel)}">\n<div class="toc-title">${escapeHtml(locale.tocTitle)}</div>\n<ul>\n${links}\n</ul>\n</nav>`;
  }

  // Insert TOC right after the first H1 if present
  let bodyHtml = htmlParts.join('\n');
  if (tocHtml) {
    const h1Index = bodyHtml.indexOf('</h1>');
    if (h1Index !== -1) {
      const insertPos = h1Index + '</h1>'.length;
      bodyHtml = `${bodyHtml.slice(0, insertPos)}\n${tocHtml}\n${bodyHtml.slice(insertPos)}`;
    } else {
      bodyHtml = `${tocHtml}\n${bodyHtml}`;
    }
  }

  return { bodyHtml, documentTitle };
}

function buildHtmlDocument(bodyHtml, title, locale) {
  const safeTitle = escapeHtml(title);
  const dateLabel = new Intl.DateTimeFormat(locale.dateLocale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date());

  return `<!DOCTYPE html>
<html lang="${escapeHtml(locale.htmlLang)}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeTitle}</title>
  <style>
    :root {
      --bg: #f6f7fb;
      --surface: #ffffff;
      --text: #1f2937;
      --muted: #6b7280;
      --border: #e5e7eb;
      --accent: #2563eb;
      --accent-soft: #eff6ff;
      --code-bg: #f3f4f6;
      --radius: 12px;
    }

    * {
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      margin: 0;
      padding: 2rem 1rem 4rem;
      font-family: "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif;
      font-size: 15.5px;
      line-height: 1.65;
      color: var(--text);
      background: var(--bg);
    }

    .manual-page {
      max-width: 900px;
      margin: 0 auto;
      padding: 2.5rem 2.75rem;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: 0 8px 30px rgba(15, 23, 42, 0.06);
    }

    h1 {
      margin: 0 0 1.25rem;
      padding-bottom: 0.75rem;
      font-size: 2rem;
      line-height: 1.25;
      color: #0f172a;
      border-bottom: 3px solid var(--accent);
    }

    h2 {
      margin: 2.25rem 0 0.85rem;
      padding-bottom: 0.35rem;
      font-size: 1.38rem;
      line-height: 1.3;
      color: #0f172a;
      border-bottom: 1px solid var(--border);
      break-after: avoid;
      page-break-after: avoid;
    }

    h3 {
      margin: 1.5rem 0 0.5rem;
      font-size: 1.1rem;
      color: #1e293b;
      break-after: avoid;
      page-break-after: avoid;
    }

    h4 {
      margin: 1.2rem 0 0.4rem;
      font-size: 1rem;
      color: #334155;
      break-after: avoid;
      page-break-after: avoid;
    }

    p {
      margin: 0 0 0.9rem;
    }

    a {
      color: var(--accent);
      text-decoration: none;
    }

    a:hover {
      text-decoration: underline;
    }

    .toc {
      margin: 1.25rem 0 2rem;
      padding: 1rem 1.25rem;
      background: var(--accent-soft);
      border: 1px solid #bfdbfe;
      border-radius: 10px;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .toc-title {
      margin-bottom: 0.5rem;
      font-size: 0.9rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #1d4ed8;
    }

    .toc ul {
      margin: 0;
      padding-left: 1.2rem;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 0.25rem 1.25rem;
    }

    .toc li {
      margin: 0.15rem 0;
    }

    ul, ol {
      margin: 0.5rem 0 1.2rem;
      padding-left: 1.5rem;
    }

    li {
      margin: 0.45rem 0;
    }

    .li-extra {
      margin: 0.35rem 0 0.5rem;
      color: #374151;
    }

    figure.screenshot {
      margin: 1.1rem 0 1.5rem;
      padding: 0.6rem;
      background: #f9fafb;
      border: 1px solid var(--border);
      border-radius: 10px;
      text-align: center;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    figure.screenshot img {
      display: block;
      max-width: 100%;
      height: auto;
      margin: 0 auto;
      border-radius: 6px;
      box-shadow: 0 2px 10px rgba(15, 23, 42, 0.08);
    }

    figure.screenshot figcaption {
      margin-top: 0.55rem;
      font-size: 0.88rem;
      color: var(--muted);
      font-style: italic;
    }

    img.inline-img {
      max-width: 100%;
      height: auto;
      vertical-align: middle;
    }

    .table-wrap {
      overflow-x: auto;
      margin: 1rem 0 1.5rem;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.94rem;
    }

    thead {
      background: #f1f5f9;
    }

    th, td {
      padding: 0.65rem 0.8rem;
      border: 1px solid var(--border);
      vertical-align: top;
    }

    th {
      font-weight: 700;
      color: #0f172a;
    }

    tr {
      break-inside: avoid;
      page-break-inside: avoid;
    }

    tbody tr:nth-child(even) {
      background: #fafbfc;
    }

    blockquote.callout {
      margin: 1rem 0 1.4rem;
      padding: 0.85rem 1.1rem;
      background: var(--accent-soft);
      border-left: 4px solid var(--accent);
      border-radius: 0 8px 8px 0;
      color: #1e3a8a;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    blockquote.callout p:last-child {
      margin-bottom: 0;
    }

    code {
      padding: 0.12rem 0.35rem;
      font-family: Consolas, "Courier New", monospace;
      font-size: 0.9em;
      background: var(--code-bg);
      border-radius: 4px;
    }

    pre {
      margin: 1rem 0 1.4rem;
      padding: 0.9rem 1.1rem;
      background: #0f172a;
      color: #f8fafc;
      border-radius: 8px;
      overflow-x: auto;
      font-size: 0.88rem;
      line-height: 1.5;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    pre code {
      padding: 0;
      background: transparent;
      color: inherit;
      font-size: inherit;
    }

    hr {
      margin: 1.8rem 0;
      border: 0;
      border-top: 1px solid var(--border);
    }

    .manual-footer {
      margin-top: 2.5rem;
      padding-top: 1rem;
      border-top: 1px solid var(--border);
      font-size: 0.82rem;
      color: var(--muted);
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    @media (max-width: 640px) {
      body {
        padding: 0.75rem 0.5rem 2rem;
      }
      .manual-page {
        padding: 1.4rem 1.1rem;
      }
      h1 {
        font-size: 1.55rem;
      }
    }

    @page {
      size: A4;
      margin: 18mm 16mm;
    }

    @media print {
      body {
        padding: 0;
        background: #ffffff;
        font-size: 10.5pt;
      }
      .manual-page {
        max-width: none;
        padding: 0;
        border: 0;
        border-radius: 0;
        box-shadow: none;
      }
      .table-wrap {
        overflow: visible;
      }
      a {
        color: #1f2937;
      }
      figure.screenshot {
        box-shadow: none;
      }
      figure.screenshot img {
        box-shadow: none;
      }
    }
  </style>
</head>
<body>
  <main class="manual-page">
    ${bodyHtml}
    <footer class="manual-footer">
      <span>${safeTitle}</span>
      <span>${escapeHtml(locale.updatedLabel)}: ${dateLabel}</span>
    </footer>
  </main>
</body>
</html>
`;
}

function findBrowser() {
  if (process.platform === 'win32') {
    const winCandidates = [
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
      path.join(process.env.LOCALAPPDATA || '', 'Google', 'Chrome', 'Application', 'chrome.exe'),
      'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
      'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    ];
    for (const candidate of winCandidates) {
      if (candidate && fs.existsSync(candidate)) {
        return candidate;
      }
    }
    return null;
  }

  if (process.platform === 'darwin') {
    const macCandidates = [
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
    ];
    for (const candidate of macCandidates) {
      if (fs.existsSync(candidate)) {
        return candidate;
      }
    }
    return null;
  }

  // Linux / other POSIX systems
  const linuxNames = [
    'google-chrome',
    'google-chrome-stable',
    'chromium',
    'chromium-browser',
    'microsoft-edge',
  ];
  for (const name of linuxNames) {
    const found = spawnSync('which', [name], { encoding: 'utf8' });
    if (found.status === 0 && found.stdout.trim()) {
      return found.stdout.trim();
    }
    const usrBin = `/usr/bin/${name}`;
    if (fs.existsSync(usrBin)) {
      return usrBin;
    }
  }
  return null;
}

function exportPdf(htmlPath, pdfPath) {
  const browserPath = findBrowser();
  if (!browserPath) {
    throw new Error('Kein unterstützter Browser (Chrome oder Edge) für den PDF-Export gefunden.');
  }

  const tmpProfile = fs.mkdtempSync(path.join(os.tmpdir(), 'manual-pdf-'));
  try {
    const fileUrl = pathToFileURL(htmlPath).href;
    const args = [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      '--no-pdf-header-footer',
      `--user-data-dir=${tmpProfile}`,
      `--print-to-pdf=${pdfPath}`,
      fileUrl,
    ];

    const result = spawnSync(browserPath, args, {
      encoding: 'utf8',
      timeout: 60000,
    });

    if (result.error) {
      throw new Error(`PDF-Export fehlgeschlagen: ${result.error.message}`);
    }
    if (result.status !== 0) {
      throw new Error(
        `Browser-Druck wurde mit Status ${result.status} beendet.\n${result.stderr || result.stdout || ''}`.trim(),
      );
    }
    if (!fs.existsSync(pdfPath) || fs.statSync(pdfPath).size === 0) {
      throw new Error(`Die PDF-Datei wurde nicht erzeugt oder ist leer: ${pdfPath}`);
    }
  } finally {
    fs.rmSync(tmpProfile, { recursive: true, force: true });
  }
}

function main() {
  const { inputFile, formats, embedImages, lang } = parseArgs(process.argv);
  const locale = LOCALES[lang];
  const absInput = path.resolve(inputFile);
  if (!fs.existsSync(absInput)) {
    throw new Error(`Markdown-Datei nicht gefunden: ${absInput}`);
  }

  const baseDir = path.dirname(absInput);
  const baseName = path.basename(absInput, path.extname(absInput));
  const markdown = fs.readFileSync(absInput, 'utf8');

  const { bodyHtml, documentTitle } = convertMarkdownToHtml(markdown, baseDir, embedImages, locale);
  const title = documentTitle || baseName;
  const fullHtml = buildHtmlDocument(bodyHtml, title, locale);

  const wantHtml = formats.includes('html');
  const wantPdf = formats.includes('pdf');
  const htmlPath = path.join(baseDir, `${baseName}.html`);
  const pdfPath = path.join(baseDir, `${baseName}.pdf`);

  let tempHtmlDir = null;
  let pdfSourceHtmlPath = htmlPath;

  try {
    if (wantHtml) {
      fs.writeFileSync(htmlPath, fullHtml, 'utf8');
      if (!fs.existsSync(htmlPath) || fs.statSync(htmlPath).size === 0) {
        throw new Error(`Die HTML-Datei konnte nicht geschrieben werden: ${htmlPath}`);
      }
      console.log(`HTML erstellt: ${htmlPath} (${fs.statSync(htmlPath).size} Bytes)`);
    } else if (wantPdf) {
      tempHtmlDir = fs.mkdtempSync(path.join(os.tmpdir(), 'manual-html-'));
      pdfSourceHtmlPath = path.join(tempHtmlDir, `${baseName}.html`);
      fs.writeFileSync(pdfSourceHtmlPath, fullHtml, 'utf8');
    }

    if (wantPdf) {
      exportPdf(pdfSourceHtmlPath, pdfPath);
      console.log(`PDF erstellt: ${pdfPath} (${fs.statSync(pdfPath).size} Bytes)`);
    }
  } finally {
    if (tempHtmlDir) {
      fs.rmSync(tempHtmlDir, { recursive: true, force: true });
    }
  }
}

try {
  main();
} catch (err) {
  console.error(`Fehler: ${err.message}`);
  process.exit(1);
}
