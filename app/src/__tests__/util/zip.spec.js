import { describe, expect, it } from 'vitest'
import { crc32, zip } from '../../util/zip.js'

const LOCAL_HEADER_SIZE = 30
const DIRECTORY_ENTRY_SIZE = 46
const END_RECORD_SIZE = 22

const bytesOf = (text) => new TextEncoder().encode(text)
const textOf = (bytes) => new TextDecoder().decode(bytes)

describe('the checksum of a file', () => {
  it('is the CRC-32 that zip readers expect', () => {
    expect(crc32(bytesOf('123456789'))).toBe(0xcbf43926)
    expect(crc32(bytesOf(''))).toBe(0)
  })
})

describe('a zip without compression', () => {
  const firstPath = 'first.txt'
  const zipped = zip([
    { path: firstPath, bytes: bytesOf('one') },
    { path: 'folder/second.txt', bytes: bytesOf('two two') },
  ])
  const view = new DataView(zipped.buffer)
  const secondFileStart = LOCAL_HEADER_SIZE + firstPath.length + 'one'.length

  it('starts with the first file, stored as it is', () => {
    const nameEnd = LOCAL_HEADER_SIZE + firstPath.length

    expect(view.getUint32(0, true)).toBe(0x04034b50)
    expect(view.getUint16(8, true)).toBe(0)
    expect(view.getUint32(14, true)).toBe(crc32(bytesOf('one')))
    expect(view.getUint32(18, true)).toBe(3)
    expect(view.getUint32(22, true)).toBe(3)
    expect(view.getUint16(26, true)).toBe(firstPath.length)
    expect(textOf(zipped.slice(LOCAL_HEADER_SIZE, nameEnd))).toBe(firstPath)
    expect(textOf(zipped.slice(nameEnd, secondFileStart))).toBe('one')
    expect(view.getUint32(secondFileStart, true)).toBe(0x04034b50)
  })

  it('ends with a directory that lists every file and where it starts', () => {
    const endRecord = zipped.length - END_RECORD_SIZE
    const directoryStart = view.getUint32(endRecord + 16, true)
    const secondEntry = directoryStart + DIRECTORY_ENTRY_SIZE + firstPath.length

    expect(view.getUint32(endRecord, true)).toBe(0x06054b50)
    expect(view.getUint16(endRecord + 8, true)).toBe(2)
    expect(view.getUint16(endRecord + 10, true)).toBe(2)
    expect(view.getUint32(endRecord + 12, true)).toBe(endRecord - directoryStart)

    expect(view.getUint32(directoryStart, true)).toBe(0x02014b50)
    expect(view.getUint32(directoryStart + 42, true)).toBe(0)
    expect(view.getUint32(secondEntry, true)).toBe(0x02014b50)
    expect(view.getUint32(secondEntry + 16, true)).toBe(crc32(bytesOf('two two')))
    expect(view.getUint32(secondEntry + 42, true)).toBe(secondFileStart)
    expect(textOf(zipped.slice(secondEntry + DIRECTORY_ENTRY_SIZE, endRecord))).toBe('folder/second.txt')
  })
})
