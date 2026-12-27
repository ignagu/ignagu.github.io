import site from '../data/site.json';

/**
 * Link that opens a new Claude chat with a message ready to send. Nothing is sent until the person presses send.
 * The message points to the original SKILL.md on GitHub because Claude can download that word for word.
 * Its web reader shortens pages, which would produce an incomplete skill.
 */
export function openInClaudeUrl(slug: string, title: string) {
  const message = `Please help me add the skill "${title}" from ${site.url}.

1. Use your code tool (for example curl) to download the original file: ${site.skillSource}/${slug}/skill/SKILL.md
Do not use your web reader for this, because it shortens the text.
2. Tell me in two or three sentences what the skill does and anything I should know before adding it.
3. Give me the file, unchanged, as a skill I can save.

If you cannot download the full file, do not rewrite it from a summary. Tell me to download it from ${site.url}/projects/${slug}/ instead.`;
  return `https://claude.ai/new?q=${encodeURIComponent(message)}`;
}
