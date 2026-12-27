import { Marked } from 'marked';

/**
 * Turns a project's SKILL.md into readable, colour coded sections for the project page.
 * Marks are worked out here at build time, so SKILL.md stays exactly what Claude receives.
 *   edit:  what the reader can change (blanks in [brackets] and defaults)
 *   ask:   moments where Claude asks, shows or waits
 *   limit: things Claude must not do
 */
export type Mark = 'edit' | 'ask' | 'limit';
export const MARKS: Mark[] = ['edit', 'ask', 'limit'];

const files = import.meta.glob<string>('../content/projects/*/skill/SKILL.md', { query: '?raw', import: 'default', eager: true });

const LIMIT = /\bnever\b(?! needed)|(?<!\b(?:they|that|you) )\b(?:do not|don't|must not)\b|\bleave out:|\bno (?:villains|notes|em dashes)\b/i;
const ASK = /\b(?:interview them|(?<!cannot )ask(?! only about what is new)|wait for|confirm (?:the|with)|show (?:the|them|their|a short|only)|tell (?:them|the user)|offer to)\b/i;

function classify(s: string): Mark | undefined {
  if (LIMIT.test(s)) return 'limit';
  if (/^\W*default:/i.test(s)) return 'edit';
  if (ASK.test(s)) return 'ask';
}

/** Split into sentences, but never inside bold, code, quotes or brackets. */
function sentences(text: string): string[] {
  const out: string[] = [];
  let cur = '';
  for (const part of text.split(/(?<=[.!?]["”)*]*)(\s+)(?=[A-Z*"“[`])/)) {
    cur += part;
    const odd = (re: RegExp) => (cur.match(re) ?? []).length % 2 === 1;
    const open = (cur.match(/\(/g) ?? []).length > (cur.match(/\)/g) ?? []).length;
    if (!/[.!?]["”)*]*$/.test(cur) || odd(/\*\*/g) || odd(/`/g) || odd(/"/g) || open) continue;
    out.push(cur);
    cur = '';
  }
  if (cur) out.push(cur);
  return out;
}

const mark = (m: Mark, html: string) => `<mark class="${m}">${html}</mark>`;
const blanks = (html: string) =>
  html.replace(/\[[^\]\n]+\](?!\()/g, (x) => mark('edit', x)).replace(/\bdefault: [^);<]+(?=[);])/g, (x) => mark('edit', x));
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const inline = new Marked();
function rich(text: string): string {
  return sentences(text)
    .map((s) => {
      const lead = s.match(/^\s*/)![0];
      const html = blanks(inline.parseInline(s.trim()) as string);
      const m = classify(s);
      return lead + (m ? mark(m, html) : html);
    })
    .join('');
}

const md = new Marked({
  renderer: {
    paragraph(t) { return `<p>${rich(t.text)}</p>\n`; },
    text(t) { return 'tokens' in t && t.tokens ? rich(t.text) : false; },
    code(t) { return `<pre tabindex="0"><code>${t.lang === 'html' ? escape(t.text) : blanks(escape(t.text))}</code></pre>\n`; },
  },
});

export function getPrompt(slug: string) {
  const raw = files[`../content/projects/${slug}/skill/SKILL.md`];
  if (!raw) throw new Error(`No SKILL.md for ${slug}`);
  const [, front, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)!;
  const description = front.match(/^description: (.*)$/m)![1];

  // Split on "## " headings, ignoring anything inside code blocks.
  const parts: { title: string; text: string }[] = [{ title: '', text: '' }];
  let fence = false;
  for (const line of body.trim().split('\n')) {
    if (line.startsWith('```')) fence = !fence;
    if (!fence && line.startsWith('## ')) parts.push({ title: line.slice(3), text: '' });
    else if (!fence && line.startsWith('# ')) continue;
    else parts.at(-1)!.text += line + '\n';
  }
  const sections = parts.map(({ title, text }) => {
    const html = md.parse(text) as string;
    return { title, html, code: text.includes('```html'), marks: MARKS.filter((m) => html.includes(`<mark class="${m}"`)) };
  });
  const words = body.replace(/```html[\s\S]*?```/g, '').split(/\s+/).filter(Boolean).length;
  return { raw, description, sections, words };
}
