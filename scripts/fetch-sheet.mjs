// Reads LIST tabs from the teacher's Google Sheet and prints them as JSON.
// Usage: npm run sheet -- 4        (one list)
//        npm run sheet -- 4 5 6    (several)
//        npm run sheet             (scan LIST 1.. until a tab is missing — prints a summary)
//        npm run sheet -- diff     (which tabs are visible to students + what differs from src/data/lessons)
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const SHEET_ID = '1rH0Q_ztqDhj3Eqb1GpZiK7v88rTwYLSe9i96AK_2bDU';
const GRAMMAR_COL = 11; // column L

const url = (n) =>
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(`LIST ${n}`)}`;

function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

async function fetchList(n) {
  const res = await fetch(url(n));
  if (!res.ok) throw new Error(`HTTP ${res.status} for LIST ${n}`);
  const rows = parseCsv(await res.text());
  const label = (rows[1]?.[0] ?? '').trim();
  // A missing tab name silently returns another tab ("MIDTERM & FINAL"), so check the label.
  if (!/^LIST \d+/i.test(label)) return null;

  const vocabulary = rows.slice(2)
    .filter((r) => r[0]?.trim())
    .map((r) => {
      const [word, ...rest] = r[0].split('\n');
      const example = rest.join(' ').replace(/^\s*Ex:\s*/i, '').trim();
      return { word: word.trim(), meaning: (r[1] ?? '').trim(), ...(example && { example }) };
    });

  // Grammar cells in column L alternate: title, then content (FORM / USE / SIGNAL WORDS).
  const cells = rows.slice(1).map((r) => (r[GRAMMAR_COL] ?? '').trim()).filter(Boolean);
  const grammar = [];
  for (let i = 0; i < cells.length; i += 2) grammar.push({ title: cells[i], content: cells[i + 1] ?? '' });

  return { list: n, label, vocabCount: vocabulary.length, vocabulary, grammar };
}

// Tabs the teacher has not hidden. Hidden tabs are still readable through the CSV URL,
// so "visible" is what tells us a list has been released to the class.
async function visibleTabs() {
  const html = await (await fetch(`https://docs.google.com/spreadsheets/d/${SHEET_ID}/htmlview`)).text();
  return [...html.matchAll(/\{name: "([^"]+)"/g)].map((m) => m[1]);
}

async function diff() {
  const tabs = await visibleTabs();
  console.log(`Visible tabs: ${tabs.join(', ')}`);
  const lessonDir = new URL('../src/data/lessons/', import.meta.url);
  for (const n of tabs.map((t) => t.match(/^LIST (\d+)$/)?.[1]).filter(Boolean).map(Number)) {
    const file = new URL(`list-${String(n).padStart(2, '0')}.js`, lessonDir);
    const sheet = await fetchList(n);
    if (!fs.existsSync(file)) {
      console.log(`LIST ${n}: NEW — "${sheet.label}", ${sheet.vocabCount} words, grammar: ${sheet.grammar.map((g) => g.title).join(' | ')}`);
      continue;
    }
    const lesson = (await import(pathToFileURL(file.pathname.replace(/^\/(\w:)/, '$1')).href)).default;
    const changes = [];
    if (sheet.vocabCount !== lesson.vocabulary.length) changes.push(`word count: sheet ${sheet.vocabCount}, web ${lesson.vocabulary.length}`);
    sheet.vocabulary.forEach((w, i) => {
      const web = lesson.vocabulary[i];
      // Words are cleaned up on the web (markers removed, capitals ...), so compare meanings in order.
      if (web?.meaning !== w.meaning) changes.push(`#${i + 1} sheet "${w.word}" = "${w.meaning}" · web "${web?.word}" = "${web?.meaning}"`);
    });
    if (sheet.grammar.length !== (lesson.grammar ?? []).length) changes.push(`grammar topics: sheet ${sheet.grammar.length}, web ${(lesson.grammar ?? []).length}`);
    console.log(`LIST ${n}: ${changes.length ? `${changes.length} difference(s)` : 'same as web'}`);
    changes.forEach((c) => console.log(`   ${c}`));
  }
}

const args = process.argv.slice(2).map(Number).filter(Boolean);
if (process.argv[2] === 'diff') {
  await diff();
} else if (args.length) {
  for (const n of args) {
    const data = await fetchList(n);
    console.log(data ? JSON.stringify(data, null, 2) : `LIST ${n}: not found`);
  }
} else {
  for (let n = 1; ; n++) {
    const data = await fetchList(n);
    if (!data) break;
    console.log(`LIST ${n}: "${data.label}" — ${data.vocabCount} words — grammar: ${data.grammar.map((g) => g.title).join(' | ')}`);
  }
}
