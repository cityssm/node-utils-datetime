const maxDateInteger = 99_991_231
const yearFactor = 10_000
const monthFactor = 100

/**
 * Determines if a number is a valid date number.
 * @param possibleDateInteger - A possible date number
 * @returns - True if the possible date integer is valid.
 */
export function isValidDateInteger(
  possibleDateInteger: unknown
): possibleDateInteger is number {
  if (
    typeof possibleDateInteger !== 'number' ||
    !Number.isSafeInteger(possibleDateInteger) ||
    possibleDateInteger < 0 ||
    possibleDateInteger > maxDateInteger
  ) {
    return false
  }

  const year = Math.floor(possibleDateInteger / yearFactor)
  const month = Math.floor((possibleDateInteger % yearFactor) / monthFactor)
  const day = possibleDateInteger % monthFactor

  // Use UTC to avoid local time changes. setUTCFullYear preserves years 0–99.
  const date = new Date(0)
  date.setUTCFullYear(year, month - 1, day)

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  )
}
