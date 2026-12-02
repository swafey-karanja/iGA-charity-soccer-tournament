/** A football shirt drawn around (0,0), roughly 116 × 104 units. */
export default function Shirt({
  fill,
  trim,
  number,
  stroke,
}: {
  fill: string;
  trim: string;
  number: number;
  stroke: string;
}) {
  return (
    <g>
      <path
        d="M-38-44 -14-52Q0-42 14-52L38-44 58-18 40-6 32-16 32 52-32 52-32-16-40-6-58-18Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M-14-52Q0-36 14-52" fill="none" stroke={trim} strokeWidth="4" />
      <text
        y="22"
        textAnchor="middle"
        fontFamily="var(--font-barlow-condensed), sans-serif"
        fontWeight="800"
        fontSize="44"
        fill={trim}
      >
        {number}
      </text>
    </g>
  );
}
