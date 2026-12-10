import { Icon } from "./Icon";

/** Stylised dark map: pure SVG street grid with a red pin. */
export function MapBlock() {
  return (
    <div className="relative h-full min-h-[220px] overflow-hidden rounded-[3px] border border-line bg-[#1d2124]">
      <svg viewBox="0 0 600 260" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g fill="#23282b">
          <rect x="30" y="20" width="110" height="70" /><rect x="170" y="30" width="150" height="60" />
          <rect x="350" y="20" width="90" height="80" /><rect x="470" y="30" width="110" height="60" />
          <rect x="40" y="130" width="90" height="100" /><rect x="170" y="125" width="110" height="105" />
          <rect x="330" y="140" width="120" height="90" /><rect x="480" y="135" width="100" height="95" />
        </g>
        <g stroke="#3a4044" strokeWidth="5" fill="none" strokeLinecap="round">
          <path d="M0 105 H600" /><path d="M0 245 L600 205" /><path d="M155 0 V260" />
          <path d="M455 0 L420 260" /><path d="M300 0 V260" strokeWidth="3" />
          <path d="M0 15 L600 40" strokeWidth="3" />
        </g>
      </svg>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full text-red">
        <Icon name="map-pin" size={44} />
      </div>
    </div>
  );
}
