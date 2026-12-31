// Ilustrações dos cartões de projeto, desenhadas em SVG para combinar com o caderno.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Os 21 pontos que o MediaPipe marca em uma mão, numa pose aberta.
const points = [
  [100, 205], [72, 188], [50, 165], [34, 143], [20, 124],
  [72, 118], [64, 84], [60, 62], [56, 42],
  [96, 112], [95, 74], [95, 50], [95, 28],
  [118, 116], [124, 82], [127, 60], [130, 40],
  [138, 128], [150, 104], [157, 88], [164, 72],
];
const bones = "0-1-2-3-4 0-5-6-7-8 5-9-13-17-0 9-10-11-12 13-14-15-16 17-18-19-20".split(" ");

export function Hand() {
  return (
    <svg className="art hand-art" viewBox="0 10 190 210" aria-hidden="true">
      {bones.map((bone) => (
        <polyline key={bone} pathLength="1" points={bone.split("-").map((i) => points[Number(i)].join(",")).join(" ")} />
      ))}
      {points.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4.5" style={{ animationDelay: `${0.5 + i * 0.04}s` }} />)}
    </svg>
  );
}

export function FixsiShot() {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="art shot" src={`${base}/fixsi.webp`} width={900} height={528} loading="lazy" alt="" />;
}

export function Chat() {
  return (
    <span className="art chat-art" aria-hidden="true">
      <span><i /><i /></span><span><i /></span><span><i /><i /><i /></span>
    </span>
  );
}
