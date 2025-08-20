"use client"
import { useEffect, useRef } from "react"
import gsap from "gsap"

export default function SlideInLeft({ children, delay = 0 }) {
  const ref = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      ref.current,
      { x: -60, autoAlpha: 0 },
      { x: 0, autoAlpha: 1, duration: 1.5, delay, ease: "power3.out" }
    )
  }, [delay])

  return <div ref={ref}>{children}</div>
}
