import {gsap} from 'gsap';
import {useRef} from "react";
import {useGSAP} from "@gsap/react";
import {DrawSVGPlugin} from "gsap/DrawSVGPlugin"; // 确保插件路径正确

gsap.registerPlugin(DrawSVGPlugin);

export default function DrawsSvg() {
    const dots = useRef<SVGEllipseElement[]>([]);
    const containerRef = useRef<HTMLDivElement>(null);
    useGSAP(() => {
    }, {scope: containerRef})

    return (
        <div ref={containerRef}
             className="h-[1000px] w-[1000px] border border-black bg-indigo-300 flex items-center justify-center">
            <svg
                className="demo"
                viewBox="0 0 360 40"
                width="800"  /* 放大显示 */
                xmlns="http://www.w3.org/2000/svg"
                style={{stroke: "white", strokeWidth: "2", fill: "none"}}
            >
                <line x1="20" y1="20" x2="340" y2="20" strokeWidth={25} stroke={'skyblue'}
                      strokeLinecap={'round'}></line>
                {new Array(5).fill(0).map((_, index) => (
                    <ellipse ref={el => {
                        if (el) {
                            dots.current[index] = el
                        }
                    }} key={index} cx={20 + index * 80} cy="20" rx="10"
                             ry="10"/>
                ))}
            </svg>
        </div>
    );
}