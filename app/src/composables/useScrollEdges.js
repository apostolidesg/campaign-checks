import { onBeforeUnmount, onMounted, ref } from 'vue'
import { SCROLL_EDGE_SLACK_PX } from '../constants/scroll.js'

export function useScrollEdges(elementRef) {
  const hasMoreLeft = ref(false)
  const hasMoreRight = ref(false)
  let observer = null

  function measure() {
    const element = elementRef.value
    if (!element) return
    hasMoreLeft.value = element.scrollLeft > SCROLL_EDGE_SLACK_PX
    hasMoreRight.value = element.scrollLeft + element.clientWidth < element.scrollWidth - SCROLL_EDGE_SLACK_PX
  }

  onMounted(() => {
    measure()
    observer = new ResizeObserver(measure)
    observer.observe(elementRef.value)
    if (elementRef.value.firstElementChild) observer.observe(elementRef.value.firstElementChild)
  })

  onBeforeUnmount(() => observer?.disconnect())

  return { hasMoreLeft, hasMoreRight, measure }
}
