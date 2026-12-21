import { CARRIAGE_RETURN, LINE_FEED, QUOTE, SEPARATOR } from '../constants/csv.js'

export function parseCsv(text) {
  const rows = []
  let row = []
  let cell = ''
  let isInsideQuotes = false

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index]
    const nextCharacter = text[index + 1]

    if (isInsideQuotes) {
      if (character !== QUOTE) {
        cell += character
      } else if (nextCharacter === QUOTE) {
        cell += QUOTE
        index += 1
      } else {
        isInsideQuotes = false
      }
    } else if (character === QUOTE) {
      isInsideQuotes = true
    } else if (character === SEPARATOR) {
      row.push(cell)
      cell = ''
    } else if (character === LINE_FEED || character === CARRIAGE_RETURN) {
      if (character === CARRIAGE_RETURN && nextCharacter === LINE_FEED) index += 1
      row.push(cell)
      rows.push(row)
      row = []
      cell = ''
    } else {
      cell += character
    }
  }

  if (cell !== '' || row.length > 0) {
    row.push(cell)
    rows.push(row)
  }
  return rows
}
