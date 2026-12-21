export function createMemoryPage() {
  const page = {
    heads: [],
    timesHeadingTookFocus: 0,
    openedAfresh: [],
    get titles() {
      return page.heads.map(({ title }) => title)
    },
    setHead(head) {
      page.heads.push(head)
    },
    focusMainHeading() {
      page.timesHeadingTookFocus += 1
    },
    openAfresh(address) {
      page.openedAfresh.push(address)
    },
  }
  return page
}
