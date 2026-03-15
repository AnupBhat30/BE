import type { CSSProperties } from "react";

const paperPieces = [
  { left: "6%", delay: "0s", duration: "17s", size: "10px", drift: "18px", rotate: "-8deg" },
  { left: "14%", delay: "3s", duration: "20s", size: "14px", drift: "-12px", rotate: "10deg" },
  { left: "22%", delay: "6s", duration: "19s", size: "8px", drift: "16px", rotate: "-12deg" },
  { left: "31%", delay: "1.5s", duration: "23s", size: "12px", drift: "-18px", rotate: "7deg" },
  { left: "40%", delay: "4.5s", duration: "18s", size: "9px", drift: "14px", rotate: "-5deg" },
  { left: "49%", delay: "8s", duration: "22s", size: "13px", drift: "-10px", rotate: "12deg" },
  { left: "57%", delay: "2.5s", duration: "21s", size: "7px", drift: "20px", rotate: "-9deg" },
  { left: "65%", delay: "7s", duration: "24s", size: "11px", drift: "-16px", rotate: "8deg" },
  { left: "73%", delay: "5.2s", duration: "18s", size: "9px", drift: "12px", rotate: "-6deg" },
  { left: "82%", delay: "9s", duration: "23s", size: "12px", drift: "-20px", rotate: "11deg" },
  { left: "90%", delay: "1s", duration: "19s", size: "8px", drift: "15px", rotate: "-10deg" },
];

export default function FloatingConfetti() {
  return (
    <div aria-hidden className="drift-field">
      {paperPieces.map((piece, index) => {
        const style = {
          left: piece.left,
          width: piece.size,
          height: piece.size,
          animationDelay: piece.delay,
          animationDuration: piece.duration,
          "--drift-x": piece.drift,
          "--paper-rotate": piece.rotate,
        } as CSSProperties;

        return <span key={`${piece.left}-${index}`} className="drift-piece" style={style} />;
      })}
    </div>
  );
}
