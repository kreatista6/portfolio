"use client";

interface WaveDividerProps {
  position?: "top" | "bottom";
  color?: string;
  className?: string;
}

export default function WaveDivider({
  position = "bottom",
  color = "bg-background",
  className = "",
}: WaveDividerProps) {
  const isBottom = position === "bottom";
  const svgPath = isBottom
    ? "M0,40 Q250,0 500,40 T1000,40 L1000,120 L0,120 Z"
    : "M0,80 Q250,120 500,80 T1000,80 L1000,0 L0,0 Z";

  return (
    <div
      className={`relative w-full h-24 ${color} overflow-hidden ${className}`}
      style={{
        marginTop: isBottom ? "-2px" : "0",
        marginBottom: isBottom ? "0" : "-2px",
      }}
    >
      <svg
        viewBox="0 0 1000 120"
        preserveAspectRatio="none"
        className="w-full h-full"
        style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))" }}
      >
        <path d={svgPath} fill="currentColor" className="text-background" />
      </svg>
    </div>
  );
}