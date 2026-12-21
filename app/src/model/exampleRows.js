import { COLUMNS } from '../constants/columns.js'
import { EXAMPLE_CAMPAIGNS, EXAMPLE_DAY, EXAMPLE_KEYS, EXAMPLE_STATUS } from '../constants/exampleCampaigns.js'
import { dayOf } from '../util/days.js'
import { formatCell } from '../util/format.js'
import { computeRow } from './campaignRow.js'

export const exampleColumns = EXAMPLE_KEYS.map((key) => COLUMNS.find((column) => column.key === key))

function rowOf(campaign, language, today) {
  const row = {
    campaign: campaign.name[language],
    start: dayOf(...campaign.start),
    end: dayOf(...campaign.end),
    pauses: [],
    status: EXAMPLE_STATUS,
    costUtd: campaign.costUtd,
    reachedByKpi: {},
    defaultKpi: null,
  }
  return computeRow(row, { totalCost: campaign.totalCost }, today)
}

export function exampleRows(language) {
  const today = dayOf(...EXAMPLE_DAY)
  return EXAMPLE_CAMPAIGNS.map((campaign) => {
    const computed = rowOf(campaign, language, today)
    return {
      name: computed.plan,
      language,
      isOnTrack: computed.costVsDays,
      cells: exampleColumns.slice(1).map((column) => ({
        key: column.key,
        isCheck: column.kind === 'check',
        text: formatCell(computed[column.key], column.kind),
      })),
    }
  })
}
