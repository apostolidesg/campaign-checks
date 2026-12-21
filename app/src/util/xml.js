import { KEPT_BY_XML, NOT_ALLOWED_IN_XML, XML_ENTITY } from '../constants/xml.js'

export function escapeXml(text) {
  return String(text)
    .replace(NOT_ALLOWED_IN_XML, '')
    .replace(KEPT_BY_XML, (character) => XML_ENTITY[character])
}
