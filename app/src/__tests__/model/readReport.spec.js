import { describe, expect, it } from 'vitest'
import { readReport } from '../../model/readReport.js'

describe('reading the export', () => {
  it('rejects a file without campaigns', () => {
    expect(readReport('Time series chart\nMonth,Clicks\nJan 2026,120\n')).toBeNull()
    expect(readReport('Campaign report\nAll time\nCampaign,Clicks,Cost\nTotal: Campaigns,10,2.00\n')).toBeNull()
    expect(readReport('Campaign report\nAll time\nCampaign,Impr.\nDemo,10\n')).toBeNull()
  })
})
