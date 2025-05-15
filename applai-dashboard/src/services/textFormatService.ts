/**
 * Converts newline characters (\\n) to HTML line breaks (&lt;br&gt;).
 * @param text - The input string with \\n characters.
 * @returns The string with \\n replaced by &lt;br&gt;.
 */
export function convertNewlinesToBreaks(text: string): string {
  return text.replace(/\n/g, "<br>")
}

/**
 * Removes all HTML tags from the given string.
 * @param html - The string containing HTML content.
 * @returns The string with all HTML tags removed.
 */
export function removeHtmlTags(html: string): string {
  return html.replace(/<\/?[^>]+(>|$)/g, "")
}

/**
 * Converts <br> and <br/> HTML tags to newline characters (\n).
 * @param html - The string containing HTML <br> tags.
 * @returns The string with <br> tags replaced by \n.
 */
export function htmlBrToNewline(html: string): string {
  return html.replace(/<br\s*\/?>/gi, "\n")
}
