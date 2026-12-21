export function createMemoryPage() {
  const page = {
    heads: [],
    timesHeadingTookFocus: 0,
    get titles() {
      return page.heads.map(({ title }) => title)
    },
    setHead(head) {
      page.heads.push(head)
    },
    focusMainHeading() {
      page.timesHeadingTookFocus += 1
    },
  }
  return page
}
