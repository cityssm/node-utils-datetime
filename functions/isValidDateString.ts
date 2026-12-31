import type { DateString } from '../types.js'

import { isValidDateInteger } from './isValidDateInteger.js'

const dateStringRegex = /^\d{4}-\d{2}-\d{2}$/v

/**
 * Determines if a string is a valid date string.
 * @param possibleDateString - A possible date string
 * @returns - True when the possible date string is valid
 */
export function isValidDateString(
  possibleDateString: unknown
): possibleDateString is DateString {
  return (
    typeof possibleDateString === 'string' &&
    dateStringRegex.test(possibleDateString) &&
    isValidDateInteger(Number(possibleDateString.replaceAll('-', '')))
  )
}
