export const CENTS_IN_EURO = 100
export const PLAIN_NUMBER = /^[-+]?(\d+\.?\d*|\.\d+)$/

export const SPACES_AND_EURO = /[\s€]/g
export const DIGITS_AND_SEPARATORS = /^\d[\d.,]*$/
export const ONLY_DIGITS = /^\d+$/
export const DOT = '.'
export const COMMA = ','
export const GROUPED_BY = {
  [DOT]: /^[1-9]\d{0,2}(\.\d{3})+$/,
  [COMMA]: /^[1-9]\d{0,2}(,\d{3})+$/,
}
