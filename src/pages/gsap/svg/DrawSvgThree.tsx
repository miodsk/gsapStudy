import {gsap} from 'gsap';
import {DrawSVGPlugin} from 'gsap/DrawSVGPlugin';
import {useRef} from "react";
import {useGSAP} from "@gsap/react";
import {stagger} from "motion";

gsap.registerPlugin(DrawSVGPlugin)
export default function DrawsSvg() {
    const pathRefs = useRef<SVGPathElement[]>([]);

    useGSAP(() => {
        const tl = gsap.timeline({repeat: -1, repeatDelay: 0.4})

        tl.fromTo(pathRefs.current, {drawSVG: '100% 100%'}, {
            duration: 1,
            drawSVG: '50% 150%',
            stagger: 0.2
        })
        tl.fromTo(pathRefs.current, {drawSVG: true}, {drawSVG: '50% 50%', duration: 1, stagger: 0.2})
        tl.fromTo(pathRefs.current, {drawSVG: '50% 50%'}, {
            duration: 1,
            drawSVG: '0% 100%',
            stagger: 0.2
        })
    })

    const setPathRef = (index: number) => (element: SVGPathElement | null) => {
        if (!element) return;
        pathRefs.current[index] = element;
    };

    return (
        <div className="h-[1000px] w-[1000px] border border-black bg-indigo-300">
            <svg id="svg2" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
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
                    xmlSpace="preserve"
                    transform="matrix(0.946656, 0, 0, 1.013786, 19.871668, 66.897072)">
                    <textPath href="#text-path-0" startOffset="600">Text On Path</textPath>
                </text>
                <path d="M 300 350 L 100 350 L 100 100 L 500 100 L 500 350 L 300 350"
                      ref={setPathRef(0)}
                      stroke="rgb(0, 0, 0)"
                      fill="none"
                      strokeWidth={8}
                      paintOrder="fill"/>
                <path d="M 300 300 L 150 300 L 150 150 L 450 150 L 450 300 L 300 300"
                      ref={setPathRef(1)}
                      stroke="rgb(0, 0, 0)"
                      fill="none"
                      strokeWidth={7}
                      paintOrder="fill"/>
                <path d="M 300 400 L 50 400 L 50 50 L 550 50 L 550 400 L 300 400"
                      ref={setPathRef(2)}
                      stroke="rgb(0, 0, 0)"
                      fill="none"
                      strokeWidth={8}
                      paintOrder="fill"/>
            </svg>
        </div>
    )
}
