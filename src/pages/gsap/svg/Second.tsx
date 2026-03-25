import {gsap} from 'gsap'
import {useRef} from 'react'
import {useGSAP} from '@gsap/react'
// 49.906 351.1 50 200 250 100 450 200 450 350
export default function Second() {
    const container = useRef(null);
    const tspanRefs = useRef<(SVGTSpanElement | null)[]>([]);
    useGSAP(() => {
        gsap.from(tspanRefs.current, {
            opacity: 1,     // 透明度
            fill: "blue",    // 改变填充颜色
            duration: 1,
            stagger: 0.1,   // 关键！每个标签间隔 0.1 秒触发，形成交错效果
            attr: {
                x: -200
            }
        });
        const tl = gsap.timeline({repeat: -1, yoyo: true});
        tl.to('#poly', {
            duration: 1,
            ease: 'bounce',
            // yoyo: true,
            repeat: -1,
            attr: {
                points: "49.906 351.1 50 200 250 100 450 200 450 350"
            }
        })
    }, {scope: container});

    return (
        <div ref={container} className="h-125 w-125 border border-black bg-indigo-300">
            <svg id="svg2" viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
                <desc>Source: openclipart.org/detail/209545</desc>
                <defs>
                    <radialGradient
                        id="radialGradient50"
                        gradientUnits="userSpaceOnUse"
                        cy="13.127"
                        cx="23.404"
                        gradientTransform="matrix(9.477364, 10.273408, 9.367074, -10.407683, -215.77565, 326.421863)"
                        r="14.286"
                    >
                        <stop id="stop52" stopColor="#ff0008" offset="0"/>
                        <stop id="stop54" stopColor="#800005" offset="1"/>
                    </radialGradient>
                </defs>
                <text x="20" y="40" font-size="20">
                    {'Hello, GSAP!'.split('').map((char, index) => (
                        <tspan ref={(el) => {
                            tspanRefs.current[index] = el;
                        }} key={index} x={index * 15}>{char}</tspan>
                    ))}
                </text>
                <polygon
                    id="poly"
                    style={{
                        fill: 'rgb(183, 183, 183)',
                        strokeWidth: '6px',
                        stroke: 'rgb(223, 223, 223)'
                    }}
                    points="49.906 351.1 50 350 250 350 450 350 450 350"
                />
            </svg>
        </div>
    )
}