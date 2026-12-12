import { onBeforeUnmount, onMounted } from 'vue'

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return true
  return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false
}

type CleanupFn = () => void

function isPromiseLike<T>(v: unknown): v is PromiseLike<T> {
  return typeof v === 'object' && v !== null && 'then' in v
}

export function useReducedMotionGuard(fn: () => void | CleanupFn | Promise<void | CleanupFn>) {
  let cleanup: void | CleanupFn
  let unmounted = false
  onMounted(() => {
    if (prefersReducedMotion()) return
    try {
      const result = fn()
      if (isPromiseLike<void | CleanupFn>(result)) {
        result
          .then((maybeCleanup) => {
            if (unmounted) {
              if (typeof maybeCleanup === 'function') maybeCleanup()
              return
            }
            cleanup = maybeCleanup
          })
          .catch((err) => {
            console.error('[motion] reduced-motion guarded task failed:', err)
          })
        return
      }
      cleanup = result
    } catch (err) {
      console.error('[motion] reduced-motion guarded task failed:', err)
    }
  })
  onBeforeUnmount(() => {
    unmounted = true
    if (typeof cleanup === 'function') cleanup()
  })
}
