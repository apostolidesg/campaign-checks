import { describe, expect, it } from 'vitest'
import { writeXlsx, xlsxParts } from '../../util/xlsx.js'

const ORANGE = 'FFF8CBAD'
const EURO_FORMAT = '#,##0.00\\ "€"'

const header = [
  { value: 'Plan', isBold: true, align: 'center' },
  { value: 'Cost %', isBold: true, align: 'center' },
]
const workbook = {
  activeSheetIndex: 1,
  sheets: [
    { name: 'All years', columnWidths: [12, 8], rows: [header] },
    {
      name: '2026',
      columnWidths: [12, 8],
      rows: [
        header,
        [{ value: 'R&D <search>', align: 'left' }, { value: 0.5, format: '0%', align: 'center', fill: ORANGE }],
        [null, { value: true, align: 'center' }],
        [{ value: 'Plan' }, { value: 46023, format: 'd-mmm-yy' }],
        [null, { value: 12.5, format: EURO_FORMAT }],
      ],
    },
  ],
}

const parts = xlsxParts(workbook)
const partAt = (path) => parts.find((part) => part.path === path).xml

describe('the files inside an xlsx', () => {
  it('has the parts Excel looks for, the list of contents first', () => {
    expect(parts.map((part) => part.path)).toEqual([
      '[Content_Types].xml',
      '_rels/.rels',
      'xl/workbook.xml',
      'xl/_rels/workbook.xml.rels',
      'xl/styles.xml',
      'xl/sharedStrings.xml',
      'xl/worksheets/sheet1.xml',
      'xl/worksheets/sheet2.xml',
    ])
    expect(partAt('[Content_Types].xml')).toContain('PartName="/xl/worksheets/sheet2.xml"')
    expect(partAt('_rels/.rels')).toContain('Target="xl/workbook.xml"')
  })

  it('names the sheets in order and opens on the active one', () => {
    const workbookXml = partAt('xl/workbook.xml')
    const relations = partAt('xl/_rels/workbook.xml.rels')

    expect(workbookXml).toContain('<sheet name="All years" sheetId="1" r:id="rId1"/>')
    expect(workbookXml).toContain('<sheet name="2026" sheetId="2" r:id="rId2"/>')
    expect(workbookXml).toContain('<workbookView activeTab="1"/>')
    expect(relations).toContain('Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"')
    expect(relations).toContain('Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"')
    expect(relations).toContain('Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"')
    expect(partAt('xl/worksheets/sheet1.xml')).not.toContain('tabSelected')
    expect(partAt('xl/worksheets/sheet2.xml')).toContain('<sheetView tabSelected="1" workbookViewId="0"/>')
  })

  it('keeps every text once, escaped', () => {
    const strings = partAt('xl/sharedStrings.xml')

    expect(strings).toContain('count="6" uniqueCount="3"')
    expect(strings).toContain(
      '<si><t xml:space="preserve">Plan</t></si><si><t xml:space="preserve">Cost %</t></si><si><t xml:space="preserve">R&amp;D &lt;search&gt;</t></si>',
    )
  })

  it('writes text, numbers and TRUE / FALSE each in its own way, and skips empty cells', () => {
    const sheet = partAt('xl/worksheets/sheet2.xml')

    expect(sheet).toContain('<row r="1"><c r="A1" s="1" t="s"><v>0</v></c><c r="B1" s="1" t="s"><v>1</v></c></row>')
    expect(sheet).toContain('<row r="2"><c r="A2" s="2" t="s"><v>2</v></c><c r="B2" s="3"><v>0.5</v></c></row>')
    expect(sheet).toContain('<row r="3"><c r="B3" s="4" t="b"><v>1</v></c></row>')
    expect(sheet).toContain('<row r="4"><c r="A4" s="0" t="s"><v>0</v></c><c r="B4" s="5"><v>46023</v></c></row>')
    expect(sheet).toContain('<row r="5"><c r="B5" s="6"><v>12.5</v></c></row>')
  })

  it('sets the width of each column', () => {
    expect(partAt('xl/worksheets/sheet2.xml')).toContain(
      '<cols><col min="1" max="1" width="12" customWidth="1"/><col min="2" max="2" width="8" customWidth="1"/></cols>',
    )
  })

  it('describes each look once: number format, bold, alignment and fill', () => {
    const styles = partAt('xl/styles.xml')

    expect(styles).toContain(
      '<numFmts count="3"><numFmt numFmtId="164" formatCode="0%"/><numFmt numFmtId="165" formatCode="d-mmm-yy"/><numFmt numFmtId="166" formatCode="#,##0.00\\ &quot;€&quot;"/></numFmts>',
    )
    expect(styles).toContain('<fills count="3">')
    expect(styles).toContain(`<fgColor rgb="${ORANGE}"/>`)
    expect(styles).toContain('<cellXfs count="7">')
    expect(styles).toContain('<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center"/></xf>')
    expect(styles).toContain('<xf numFmtId="164" fontId="0" fillId="2" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center"/></xf>')
    expect(styles).toContain('<xf numFmtId="165" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyAlignment="1"></xf>')
  })

  it('goes on to two letters after column Z', () => {
    const wideRow = Array.from({ length: 28 }, (unused, index) => ({ value: index }))
    const [sheet] = xlsxParts({ activeSheetIndex: 0, sheets: [{ name: 'Wide', columnWidths: [], rows: [wideRow] }] }).slice(-1)

    expect(sheet.xml).toContain('<c r="Z1" s="0"><v>25</v></c><c r="AA1" s="0"><v>26</v></c><c r="AB1" s="0"><v>27</v></c>')
    expect(sheet.xml).not.toContain('<cols>')
  })
})

describe('the xlsx file', () => {
  it('is a zip that starts with the list of contents', () => {
    const file = writeXlsx(workbook)
    const firstName = new TextDecoder().decode(file.slice(30, 30 + '[Content_Types].xml'.length))

    expect(file).toBeInstanceOf(Uint8Array)
    expect(new DataView(file.buffer).getUint32(0, true)).toBe(0x04034b50)
    expect(firstName).toBe('[Content_Types].xml')
  })
})
