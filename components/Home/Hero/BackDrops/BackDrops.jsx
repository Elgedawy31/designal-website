"use client"
import React, { useRef } from 'react'
import styles from "../hero.module.scss"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function BackDrops() {
    const boxRef = useRef(null)

    useGSAP(() => {
        gsap.to(boxRef.current,
            {
                scale: 1,
                opacity: 0,
                scrollTrigger: {
                    trigger: boxRef.current,
                    start: "center center",
                    end: "bottom 80%",
                    scrub: true,
                    markers: true,
                    // immediateRender: false
                },
                // ease: "power1.out"
            }
        )
    }, [])

    return (
        <>
        {/* <div ref={boxRef} className={styles.section__backdrop}>
            DESIGNAL ENGINEERING
        </div> */}

        <div className={styles.section__darkBannar} >

        </div>
        </>
    )
}

export default BackDrops