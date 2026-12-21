export function createMemoryPage() {
  const page = {
    titles: [],
    timesHeadingTookFocus: 0,
    setTitle(title) {
      page.titles.push(title)
    },
    focusMainHeading() {
      page.timesHeadingTookFocus += 1
    },
  }
  return page
}
