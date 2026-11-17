/**
 * Splits a hero title into a plain first line and an emphasised last word
 * ("Car Rental" -> ["Car", "Rental"]). Japanese titles have no spaces, so they
 * stay on one line with no emphasised part.
 */
export function splitHeroTitle(title: string | undefined, fallback: string): [string, string] {
  const text = (title || fallback).trim()
  const lastSpace = text.lastIndexOf(' ')
  if (lastSpace === -1) return [text, '']
  return [text.slice(0, lastSpace), text.slice(lastSpace + 1)]
}
