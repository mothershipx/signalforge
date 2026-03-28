import { type PropsWithChildren, useRef } from "react";

import "./SpotlightCard.css";

type SpotlightCardProps = PropsWithChildren<{
  className?: string;
}>;

export function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  const onMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    ref.current.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  };

  return (
    <div className={`spotlight-card ${className}`.trim()} onMouseMove={onMove} ref={ref}>
      {children}
    </div>
  );
}
