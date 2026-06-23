import React from 'react';

const c7 = {
  "outer-right-to-inner-left": { marginRight: "4rem" },
  "outer-left-to-inner-right": { marginLeft: "4rem", transform: "scaleX(-1)" },
  "inner-right-to-middle": { width: "100%", transform: "scaleY(1)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" },
  "inner-left-to-middle": { width: "100%", transform: "scaleX(-1)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", overflow: "hidden" },
  "middle-to-inner-right": { width: "100%", transform: "scale(1,-1)" },
  "middle-to-inner-left": { width: "100%", transform: "scale(-1,-1)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" },
  "middle": { width: "100%", transform: "scaleX(-1)", display: "flex", flexDirection: "column", alignItems: "center" }
};

const u7 = {
  small: { heights: ["25rem", "15rem"] },
  middle: { heights: ["35rem", "25rem"] },
  large: { heights: ["45rem", "35rem"] },
  extraLarge: { heights: ["55rem", "45rem"] }
};

const d7 = {
  "outer-right-to-inner-left": { marginTop: "-6rem", width: "100%" },
  "outer-left-to-inner-right": { marginTop: "-6rem", width: "100%" },
  "inner-right-to-middle": { marginTop: "-20rem", width: "50%", zIndex: "-10" },
  "inner-left-to-middle": { marginTop: "-10rem", width: "50%", zIndex: "-10" },
  "middle-to-inner-right": { width: "75%" },
  "middle-to-inner-left": { marginTop: "-2.5rem", width: "50%" },
  middle: { marginTop: "-2.5rem", width: "0%", display: "none" }
};

const f7 = {
  "outer-right-to-inner-left": { widths: ["74.45%", "74.45%"] },
  "outer-left-to-inner-right": { widths: ["75%", "75%"] },
  "inner-right-to-middle": { widths: ["50.1%", "49%"] },
  "inner-left-to-middle": { widths: ["50.1%", "49%"] },
  "middle-to-inner-right": { widths: ["33.4%", "50.03%"] },
  "middle-to-inner-left": { widths: ["50.1%", "49%"] },
  middle: { widths: ["0%", "0%"] }
};

export default function Dr({ direction, color, thickness, height, dividerStyle }) {
  const o = {
    borderColor: `var(--${color})`,
    borderStyle: dividerStyle
  };
  const s = u7[height];
  const a = c7[direction];
  const l = d7[direction];
  const c = f7[direction];

  return (
    <div style={a} className="relative">
      <div className="flex justify-end mb-10" style={{ height: s?.heights[0], ...l }}>
        <div className="h-full" style={{ ...o, borderRightWidth: thickness, borderBottomWidth: thickness, width: c?.widths[0] }} />
      </div>
      <div className="flex justify-end -mt-10" style={{ height: s?.heights[1] }}>
        <div className="h-full" style={{ ...o, borderLeftWidth: thickness, width: c?.widths[1] }} />
      </div>
    </div>
  );
}
