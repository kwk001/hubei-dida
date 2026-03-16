import { useState, useEffect, useRef } from 'react'

export const useAnimatedNumber = (endValue, duration = 1500) => {
  const [displayValue, setDisplayValue] = useState(0)
  const startTimeRef = useRef(null)
  const startValueRef = useRef(0)

  useEffect(() => {
    const animate = (currentTime) => {
      if (!startTimeRef.current) {
        startTimeRef.current = currentTime
        startValueRef.current = displayValue
      }

      const elapsed = currentTime - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentValue = Math.floor(startValueRef.current + (endValue - startValueRef.current) * easeOutQuart)

      setDisplayValue(currentValue)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)

    return () => {
      startTimeRef.current = null
    }
  }, [endValue, duration])

  return displayValue
}

export default useAnimatedNumber
