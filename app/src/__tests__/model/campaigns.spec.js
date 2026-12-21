import { describe, expect, it } from 'vitest'
import { isByDay, readCampaigns } from '../../model/campaigns.js'
import { readReport } from '../../model/readReport.js'
import { dayOf } from '../../util/days.js'

const campaignsOf = (csv) => readCampaigns(readReport(csv).rows)
const named = (campaigns, name) => campaigns.find((campaign) => campaign.campaign === name)

describe('the KPI of a campaign', () => {
  const byType = [
    'Campaign report',
    'All time',
    'Year,Campaign,Status,Campaign type,TrueView views,Impr.,Clicks,Cost',
    '2025,Demo video,Paused,Video,"9,000","30,000",12,63.00',
    '2026,Demo video,Paused,Video,"1,000","5,000",3,7.00',
    '2026,Demo display,Eligible,Display,40,"900,000","1,234",99.99',
    '2026,Demo search,Eligible,Search,0,"20,500","2,050","1,025.40"',
    '2026,Demo pmax,Eligible,Performance Max,55,"1,100,000","28,000","6,380.00"',
  ].join('\n')

  it('starts as Views for Video, Impressions for Display and Clicks for the rest', () => {
    const campaigns = campaignsOf(byType)
    expect(named(campaigns, 'Demo video').defaultKpi).toBe('Views')
    expect(named(campaigns, 'Demo display').defaultKpi).toBe('Impressions')
    expect(named(campaigns, 'Demo search').defaultKpi).toBe('Clicks')
    expect(named(campaigns, 'Demo pmax').defaultKpi).toBe('Clicks')
  })

  it('keeps what the campaign reached for every KPI, in total and by year', () => {
    const video = named(campaignsOf(byType), 'Demo video')
    expect(video.reachedByKpi).toEqual({ Clicks: 15, Impressions: 35000, Views: 10000 })
    expect(video.costUtd).toBe(70)
    expect(video.byYear.get(2026).reachedByKpi).toEqual({ Clicks: 3, Impressions: 5000, Views: 1000 })
  })

  it('is Clicks, with nothing for Views, when the export has no type and no views', () => {
    const [campaign] = campaignsOf('Campaign report\nAll time\nCampaign,Status,Impr.,Clicks,Cost\nDemo,Eligible,500,20,4.00\n')
    expect(campaign.defaultKpi).toBe('Clicks')
    expect(campaign.reachedByKpi).toEqual({ Clicks: 20, Impressions: 500, Views: null })
  })
})

describe('a campaign in a report by month', () => {
  const byMonth = [
    'Campaign report',
    '"December 1, 2025 - March 20, 2026"',
    'Month,Campaign,Status,Campaign type,TrueView views,Impr.,Clicks,Cost',
    'December 2025,Demo search,Eligible,Search,0,500,40,9.75',
    'January 2026,Demo search,Eligible,Search,0,"1,000",100,50.00',
    'February 2026,Demo search,Eligible,Search,0,0,0,0.00',
    'March 2026,Demo search,Eligible,Search,0,"2,000",250,70.25',
  ].join('\n')
  const [campaign] = campaignsOf(byMonth)

  it('adds up the months of each year, and all of them in total', () => {
    expect(campaign.byYear.get(2026).reachedByKpi).toEqual({ Clicks: 350, Impressions: 3000, Views: 0 })
    expect(campaign.byYear.get(2026).costUtd).toBe(120.25)
    expect(campaign.byYear.get(2025).reachedByKpi.Clicks).toBe(40)
    expect(campaign.reachedByKpi.Clicks).toBe(390)
    expect(campaign.costUtd).toBe(130)
  })

  it('remembers the months it was active in', () => {
    expect(campaign.byYear.get(2026).activeMonths).toEqual([dayOf(2026, 0, 1), dayOf(2026, 2, 1)])
    expect(campaign.byYear.get(2025).activeMonths).toEqual([dayOf(2025, 11, 1)])
  })

  it('has no months in a report by year', () => {
    const [yearly] = campaignsOf('Campaign report\nAll time\nYear,Campaign,Status,Impr.,Clicks,Cost\n2026,Demo,Eligible,500,20,4.00\n')

    expect(yearly.byYear.get(2026).activeMonths).toEqual([])
    expect(yearly.byYear.get(2026).costUtd).toBe(4)
  })
})

describe('a campaign in a report by day', () => {
  const byDay = [
    'Campaign report',
    '"December 30, 2025 - January 4, 2026"',
    'Day,Campaign status,Campaign,Status,Campaign type,TrueView views,Impr.,Clicks,Cost',
    '2025-12-30,Enabled,Demo search,Eligible,Search,0,500,40,9.75',
    '2025-12-31,Enabled,Demo search,Eligible,Search,0,0,0,0.00',
    '2026-01-01,Enabled,Demo search,Eligible,Search,0,"1,000",100,50.00',
    '2026-01-02,Enabled,Demo search,Eligible,Search,0,0,0,0.00',
    '2026-01-03,Enabled,Demo search,Eligible,Search,0,"2,000",250,70.25',
    '2026-01-04,Enabled,Demo search,Eligible,Search,0,0,0,0.00',
    ' --,Total: Campaigns, --,,,0,"3,500",390,130.00',
    '2026-01-03,Total: Search,,,,0,"2,000",250,70.25',
  ].join('\n')
  const campaigns = campaignsOf(byDay)
  const [campaign] = campaigns

  it('leaves the total rows out', () => {
    expect(campaigns.map((each) => each.campaign)).toEqual(['Demo search'])
  })

  it('adds up the days of each year, and all of them in total', () => {
    expect(campaign.byYear.get(2026).reachedByKpi).toEqual({ Clicks: 350, Impressions: 3000, Views: 0 })
    expect(campaign.byYear.get(2026).costUtd).toBe(120.25)
    expect(campaign.byYear.get(2025).reachedByKpi.Clicks).toBe(40)
    expect(campaign.reachedByKpi.Clicks).toBe(390)
    expect(campaign.costUtd).toBe(130)
  })

  it('remembers the days it was active on', () => {
    expect(campaign.byYear.get(2026).activeDays).toEqual([dayOf(2026, 0, 1), dayOf(2026, 0, 3)])
    expect(campaign.byYear.get(2025).activeDays).toEqual([dayOf(2025, 11, 30)])
    expect(campaign.byYear.get(2026).activeMonths).toEqual([])
  })

  it('remembers the last day the report has for it, active or not', () => {
    expect(campaign.lastDayInReport).toBe(dayOf(2026, 0, 4))
  })

  it('is known as a report by day', () => {
    expect(isByDay(campaigns)).toBe(true)
    expect(isByDay(campaignsOf('Campaign report\nCustom\nMonth,Campaign,Status,Impr.,Clicks,Cost\nMarch 2026,Demo,Eligible,500,20,4.00\n'))).toBe(false)
  })

  it('goes by the day when the report has the month as well', () => {
    const [both] = campaignsOf('Campaign report\nCustom\nMonth,Day,Campaign,Status,Impr.,Clicks,Cost\nMarch 2026,2026-03-09,Demo,Eligible,500,20,4.00\n')

    expect(both.byYear.get(2026).activeDays).toEqual([dayOf(2026, 2, 9)])
    expect(both.byYear.get(2026).activeMonths).toEqual([])
  })

  it('has no days in a report by month', () => {
    const [monthly] = campaignsOf('Campaign report\nCustom\nMonth,Campaign,Status,Impr.,Clicks,Cost\nMarch 2026,Demo,Eligible,500,20,4.00\n')

    expect(monthly.byYear.get(2026).activeDays).toEqual([])
    expect(monthly.lastDayInReport).toBeNull()
  })
})
