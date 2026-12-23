"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { LETTER, STROKES, pathOf } from "./letter";

/** So near has the finger to come to a point of the letter. */
const REACH = 9;
const POINTS = STROKES.flat();

/**
 * The letter of the first screen can really be written, as in the app: with a
 * finger, a pen or the mouse. A wrong line is no mistake, it just stays there.
 */
export default function TraceLetter({
  label,
  invite,
  praise,
  again,
}: {
  label: string;
  invite: string;
  praise: string;
  again: string;
}) {
  const svg = useRef<SVGSVGElement>(null);
  const [lines, setLines] = useState<[number, number][][]>([]);
  const [writing, setWriting] = useState(false);

  const written = lines.flat();
  const done =
    !writing &&
    written.length > 0 &&
    POINTS.filter(([x, y]) =>
      written.some(([a, b]) => Math.hypot(a - x, b - y) < REACH),
    ).length >=
      POINTS.length * 0.95;

  const at = (e: { clientX: number; clientY: number }): [number, number] => {
    const box = svg.current!.getBoundingClientRect();
    return [
      Math.round(((e.clientX - box.left) / box.width) * 1000) / 10,
      Math.round(((e.clientY - box.top) / box.height) * 1000) / 10,
    ];
  };

  return (
    <div className="flex items-end justify-center">
      <svg
        ref={svg}
        viewBox="0 0 100 100"
        role="img"
        aria-label={label}
        className="w-64 sm:w-80 lg:w-[26rem] shrink-0 cursor-crosshair select-none"
        style={{ touchAction: "none" }}
        onPointerDown={(e) => {
          if (done) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          const point = at(e);
          setWriting(true);
          setLines((all) => [...all, [point]]);
        }}
        onPointerMove={(e) => {
          if (!writing) return;
          const point = at(e);
          setLines((all) => [...all.slice(0, -1), [...all[all.length - 1], point]]);
        }}
        onPointerUp={() => setWriting(false)}
        onPointerCancel={() => setWriting(false)}
      >
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={LETTER} stroke="#1F2A44" strokeWidth={26} />
          <path d={LETTER} stroke={done ? "#FFF3BF" : "#FFFFFF"} strokeWidth={23} />
          <path d={LETTER} stroke="#8B93A5" strokeWidth={1.4} strokeDasharray="0.1 5" />
          {lines.length === 0 &&
            STROKES.map((stroke, i) => (
              <path
                key={i}
                d={pathOf(stroke)}
                pathLength={1}
                className="tikotako-show"
                style={{ animationDelay: `${0.6 + i * 1.7}s`, animationDuration: i ? "0.9s" : "1.7s" }}
                stroke="#FF7A6B"
                strokeWidth={5}
              />
            ))}
          {lines.map((line, i) => (
            // A touch without a move is a dot.
            <path key={i} d={pathOf(line.length > 1 ? line : [line[0], line[0]])} stroke="#1F2A44" strokeWidth={6} />
          ))}
        </g>
        {lines.length === 0 &&
          STROKES.map(([[x, y]], i) => (
            <g key={i}>
              <circle cx={x} cy={i ? y - 1 : y} r={4.6} fill="#F5C400" stroke="#1F2A44" strokeWidth={0.8} />
              <text x={x} y={(i ? y - 1 : y) + 2} textAnchor="middle" fontSize={6} fill="#1F2A44">
                {i + 1}
              </text>
            </g>
          ))}
      </svg>
      <div className="-ml-4 sm:-ml-2 flex w-28 sm:w-40 lg:w-44 shrink-0 flex-col items-center">
        <p
          aria-live="polite"
          className="mb-3 rounded-2xl border-2 border-[#1F2A44] bg-white px-3 py-2 text-center text-sm sm:text-base leading-snug text-[#1F2A44]"
        >
          {done ? praise : invite}
        </p>
        <Image
          src={`/images/tikotako/girl-${done ? "happy" : "wave"}.webp`}
          alt=""
          width={810}
          height={1024}
          loading="eager"
          sizes="180px"
          className="h-auto w-full"
        />
        <button
          type="button"
          onClick={() => setLines([])}
          className={`mt-2 rounded-full bg-[#F5C400] px-4 py-2 text-sm font-bold text-[#1F2A44] focus-visible:outline-3 focus-visible:outline-white ${
            lines.length > 0 && !writing ? "" : "invisible"
          }`}
        >
          {again}
        </button>
      </div>
    </div>
  );
}
