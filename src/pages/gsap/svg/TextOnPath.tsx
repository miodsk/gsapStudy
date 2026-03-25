import {gsap} from 'gsap';
import {useRef, useState, useEffect} from "react";
import {useGSAP} from "@gsap/react";

export default function TextOnPath() {
    const textPathRef = useRef<SVGTextPathElement>(null);
    useGSAP(() => {
        gsap.to(textPathRef.current, {
            duration: 3,
            ease: 'none',
            yoyo: true,
            repeat: -1,
            attr: {
                startOffset: 700
            }
        })
    })
    return (
        <svg id="svg2" viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
            <desc>Source: openclipart.org/detail/209545</desc>
            <defs>
                <path id="text-path-0"
                      d="M -18.05 179.565 C 31.99 81.289 132.07 81.289 232.15 179.565 C 332.23 277.841 432.31 277.84 482.35 179.565"/>
            </defs>
            <text
                fill="rgb(51, 51, 51)"
                fontFamily='"Baloo 2"'
                fontSize="61.66px"
                fontWeight={800}
                letterSpacing="0.4px"
                transform="matrix(0.946656, 0, 0, 1.013786, 19.871668, 66.897072)"
            >
                <textPath href="#text-path-0" ref={textPathRef} startOffset={-400}>Text On Path</textPath>
            </text>
            <path
                style={{stroke: 'red', fill: 'none'}}
                d="M -18.05 179.565 C 31.99 81.289 132.07 81.289 232.15 179.565 C 332.23 277.841 432.31 277.84 482.35 179.565"
                transform="matrix(0.946656, 0, 0, 1.013786, 19.871668, 66.897072)"
            />
        </svg>
    );
}