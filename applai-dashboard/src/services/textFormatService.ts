// File: `applai-dashboard/src/services/textFormatService.ts`

/**
 * Converts newline characters (\n) to HTML line breaks (<br>).
 * @param text - The input string with \n characters.
 * @returns The string with \n replaced by <br>.
 */
export function convertNewlinesToBreaks(text: string): string {
  return text.replace(/\n/g, "<br>");
}

/**
 * Converts HTML line breaks (<br>) to newline characters (\n).
 * @param text - The input string with <br> tags.
 * @returns The string with <br> replaced by \n.
 */
export function convertBreaksToNewlines(text: string): string {
  return text.replace(/<br>/g, "\n");
}