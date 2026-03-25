import {gsap} from 'gsap'
import {useRef} from 'react'
import {useGSAP} from '@gsap/react'

export default function Ants() {
    const rectRef = useRef<SVGRectElement>(null);
    const lineRef = useRef<SVGLineElement>(null);
    useGSAP(() => {
        const tl = gsap.timeline()
        tl.to(lineRef.current, {
            duration: 3,
            ease: 'none',
            // repeat: -1,
            // repeatDelay: 1,
            strokeDashoffset: 0
        })
        tl.to(rectRef.current, {
            duration: 3,
            ease: 'none',
            // repeat: -1,
            strokeDashoffset: 0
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
                <textPath href="#text-path-0" startOffset={600}>Text On Path</textPath>
            </text>
            {/*<rect*/}
            {/*    ref={rectRef}*/}
            {/*    x={50}           // 矩形的左上角 X*/}
            {/*    y={50}           // 矩形的左上角 Y*/}
            {/*    width={400}*/}
            {/*    height={300}*/}
            {/*    fill="none"      // 不填充颜色，只留边框*/}
            {/*    stroke="rgb(0, 0, 0)"*/}
            {/*    strokeWidth={9}*/}
            {/*    strokeLinecap="round"*/}
            {/*    strokeDasharray='20, 40, 5, 50'*/}
            {/*    pathLength={920}*/}
            {/*/>*/}
            <line strokeDasharray={450} strokeDashoffset={450} ref={lineRef} x1={50} y1={30} x2={450} y2={30}
                  stroke="red" strokeWidth={2}/>
            <rect ref={rectRef}
                  x={50}           // 矩形的左上角 X
                  y={50}           // 矩形的左上角 Y
                  width={400}
                  height={300}
                  fill="none"      // 不填充颜色，只留边框
                  strokeDasharray={1400}
                  strokeDashoffset={1400}
                  stroke="rgb(0, 0, 0)"/>
        </svg>
    )
}