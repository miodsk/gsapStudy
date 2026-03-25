import {gsap} from 'gsap';
import {useRef, useState, useEffect} from "react";
import {useGSAP} from "@gsap/react";

gsap.registerPlugin(DrawSVGPlugin)
export default function DrawsSvg() {
    const svgRef = useRef<SVGSVGElement>(null);
    const rectRef = useRef<SVGRectElement>(null);
    const lineRef = useRef<SVGLineElement>(null);
    useGSAP(() => {
        gsap.fromTo(rectRef.current, {drawSVG: '550 550'}, {
            duration: 3,
            drawSVG: '950 150',
            ease: 'none',
        })
        const tl = gsap.timeline({repeat: -1, repeatDelay: 1})
        tl.fromTo(lineRef.current, {drawSVG: '100% 100%'}, {drawSVG: '50% 150%', duration: 1})
        // tl.to(lineRef.current, {drawSVG: '50% 50%', duration: 1})
        tl.fromTo(lineRef.current, {drawSVG: true}, {drawSVG: '50% 50%', duration: 1})
    }, {scope: svgRef})
    return (
        <div className="h-[1000px] w-[1000px] border border-black bg-indigo-300">
            <svg ref={svgRef} viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
                <rect ref={rectRef} x="100" y="125" width="300" height="100" fill='none' stroke='red'
                      strokeWidth={10}></rect>
                <line ref={lineRef} strokeWidth={10} stroke={'red'} x1="100" y1="100" x2="400" y2="100"></line>
            </svg>
        </div>
    )
}
