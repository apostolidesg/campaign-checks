import {
  ALL_BITS_SET,
  BITS_IN_BYTE,
  BYTE_VALUES,
  CRC_POLYNOMIAL,
  DIRECTORY_HEADER_SIGNATURE,
  DOS_FIRST_DAY,
  DOS_MIDNIGHT,
  END_RECORD_SIGNATURE,
  FIRST_DISK,
  LAST_BYTE,
  LOCAL_HEADER_SIGNATURE,
  LONG,
  NO_ATTRIBUTES,
  NO_COMMENT,
  NO_EXTRA_FIELD,
  NO_FLAGS,
  SHORT,
  STORED,
  ZIP_VERSION,
} from '../constants/zip.js'

const encoder = new TextEncoder()

const crcTable = Uint32Array.from({ length: BYTE_VALUES }, (unused, byte) => {
  let remainder = byte
  for (let bit = 0; bit < BITS_IN_BYTE; bit += 1) {
    remainder = remainder & 1 ? (remainder >>> 1) ^ CRC_POLYNOMIAL : remainder >>> 1
  }
  return remainder
})

export function crc32(bytes) {
  let crc = ALL_BITS_SET
  for (const byte of bytes) crc = crcTable[(crc ^ byte) & LAST_BYTE] ^ (crc >>> BITS_IN_BYTE)
  return (crc ^ ALL_BITS_SET) >>> 0
}

const sizeOf = (chunks) => chunks.reduce((size, chunk) => size + chunk.length, 0)

function join(chunks) {
  const joined = new Uint8Array(sizeOf(chunks))
  let offset = 0
  for (const chunk of chunks) {
    joined.set(chunk, offset)
    offset += chunk.length
  }
  return joined
}

function littleEndian(fields) {
  const view = new DataView(new ArrayBuffer(fields.reduce((size, [width]) => size + width, 0)))
  let offset = 0
  for (const [width, value] of fields) {
    if (width === SHORT) view.setUint16(offset, value, true)
    else view.setUint32(offset, value, true)
    offset += width
  }
  return new Uint8Array(view.buffer)
}

function fileFields(entry) {
  return [
    [SHORT, ZIP_VERSION],
    [SHORT, NO_FLAGS],
    [SHORT, STORED],
    [SHORT, DOS_MIDNIGHT],
    [SHORT, DOS_FIRST_DAY],
    [LONG, entry.crc],
    [LONG, entry.bytes.length],
    [LONG, entry.bytes.length],
    [SHORT, entry.name.length],
    [SHORT, NO_EXTRA_FIELD],
  ]
}

function localHeader(entry) {
  return littleEndian([[LONG, LOCAL_HEADER_SIGNATURE], ...fileFields(entry)])
}

function directoryHeader(entry) {
  return littleEndian([
    [LONG, DIRECTORY_HEADER_SIGNATURE],
    [SHORT, ZIP_VERSION],
    ...fileFields(entry),
    [SHORT, NO_COMMENT],
    [SHORT, FIRST_DISK],
    [SHORT, NO_ATTRIBUTES],
    [LONG, NO_ATTRIBUTES],
    [LONG, entry.offset],
  ])
}

function endRecord(fileCount, directorySize, directoryOffset) {
  return littleEndian([
    [LONG, END_RECORD_SIGNATURE],
    [SHORT, FIRST_DISK],
    [SHORT, FIRST_DISK],
    [SHORT, fileCount],
    [SHORT, fileCount],
    [LONG, directorySize],
    [LONG, directoryOffset],
    [SHORT, NO_COMMENT],
  ])
}

export function zip(files) {
  const stored = []
  const directory = []
  let offset = 0

  for (const file of files) {
    const entry = { name: encoder.encode(file.path), bytes: file.bytes, crc: crc32(file.bytes), offset }
    const chunks = [localHeader(entry), entry.name, entry.bytes]
    stored.push(...chunks)
    directory.push(directoryHeader(entry), entry.name)
    offset += sizeOf(chunks)
  }

  return join([...stored, ...directory, endRecord(files.length, sizeOf(directory), offset)])
}
