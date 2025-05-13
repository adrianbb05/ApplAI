/**
 * Converts newline characters (\\n) to HTML line breaks (&lt;br&gt;).
 * @param text - The input string with \\n characters.
 * @returns The string with \\n replaced by &lt;br&gt;.
 */
export function convertNewlinesToBreaks(text: string): string {
  return text.replace(/\n/g, "<br>");
}

/**
 * Converts HTML line breaks (&lt;br&gt;) to newline characters (\\n).
 * @param text - The input string with &lt;br&gt; tags.
 * @returns The string with &lt;br&gt; replaced by \\n.
 */
export function convertBreaksToNewlines(text: string): string {
  return text.replace(/<br>/g, "\n");
}