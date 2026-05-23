/**
 * Creates a throttled function that only invokes the provided function at most once per specified interval.
 *
 * @param fn - The function to throttle
 * @param delay - The minimum time in milliseconds between invocations
 * @returns A throttled version of the function
 */
export function throttle<T extends (...args: Parameters<T>) => void>(
    fn: T,
    delay: number,
): (...args: Parameters<T>) => void {
    let lastCall = 0

    return (...args: Parameters<T>) => {
        const now = Date.now()
        if (now - lastCall >= delay) {
            lastCall = now
            fn(...args)
        }
    }
}
