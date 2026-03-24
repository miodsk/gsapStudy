import { gsap } from 'gsap'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'

export default function First() {
  const containerRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<SVGLineElement>(null)
    const textRef = useRef<SVGTextElement>(null)
  const polygonRef = useRef<SVGPolygonElement>(null)
  useGSAP(
    () => {
      const tl = gsap.timeline({
          repeat: -1,
      })
        tl.to(lineRef.current, {
            duration: 3,
            ease: 'none',
            yoyo: true,
            repeat: -1,
            attr:{
                d: "M 100 100 C 100 100 173.72 197.105 250 100 C 326.28 2.895 400 100 400 100"
            }
        })
        gsap.set(textRef.current, {

        })

        return tl
    },
    { scope: containerRef },
  )
// M 100 100 C 100 100 173.72 197.105 250 100 C 326.28 2.895 400 100 400 100
  return (
  <div ref={containerRef} className="h-[1000px] w-[1000px] border border-black bg-indigo-300">
    <svg
        viewBox="0 0 400 100" // 缩小了 viewBox 以便更好地观察文本
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-lg"
      >
        <defs>
          {/* 引入字体 */}
          <style>
            {`@import url('https://fonts.googleapis.com/css2?family=Aboreto&display=swap');`}
          </style>

          {/* 修正后的渐变 */}
          <linearGradient
            id="gradient-0"
            gradientUnits="userSpaceOnUse"
            x1="147.515" y1="27.026"
            x2="147.515" y2="59.024"
            gradientTransform="matrix(1, 0, 0, 1, 55.109, 172.973)"
          >
            <stop offset="0" stopColor="#6856e4" />
            <stop offset="1" stopColor="rgb(18.145%, 17.17%, 69.393%)" />
          </linearGradient>
        </defs>

        <text
          x="100"
          y="225.598"
          ref={textRef}
          style={{
            fill: "url(#gradient-0)",
            fontFamily: "'Aboreto', cursive",
            fontSize: "28px",
            fontStyle: "italic",
            textTransform: "capitalize",
            whiteSpace: "pre",
              opacity:1
          }}
          // 或者直接作为属性
          transform="translate(0, -180)" // 调整位置使其在新的 viewBox 内可见
        >
          Hello World
        </text>
      </svg>
  </div>
)
}
