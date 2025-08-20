"use client"
import { useEffect, useRef } from "react"
import gsap from "gsap"

export default function FadeIn({ children }) {
  const ref = useRef(null)

  useEffect(() => {
    gsap.fromTo(ref.current, { opacity: 0 }, { opacity: 1, duration: 1 })
  }, [])

  return <div ref={ref}>{children}</div>
}
