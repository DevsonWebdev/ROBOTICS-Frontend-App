import type React from "react";

function CircleBtn({ children }: { children: React.ReactNode }) {
  return (
    <button className="w-10 h-10 rounded-full bg-accent bg-accent/90 text-white flex items-center justify-center">
      <span className="text-lg font-bold">{children}</span>
    </button>
  );
}

export default CircleBtn;
