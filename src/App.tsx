import { useEffect, useMemo, useRef, useState } from "react";
import { useAnimate } from "motion/react";
import "./App.css";

const CIRCLE_DIAMETER = 50;
const CIRCLE_RADIUS = CIRCLE_DIAMETER / 2;

const IDLE_MESSAGE = "Click anywhere inside the viewport to move the circle.";
const MOVING_MESSAGE = "Animating… click again to retarget.";

type RippleState = {
  id: number;
  x: number;
  y: number;
} | null;

export default function App() {
  const surfaceRef = useRef<HTMLDivElement | null>(null);
  const [scope, animate] = useAnimate();
  const [status, setStatus] = useState<"idle" | "moving">("idle");
  const [ripple, setRipple] = useState<RippleState>(null);
  const activeAnimationRef = useRef<ReturnType<typeof animate> | null>(null);
  const rippleTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!surfaceRef.current || !scope.current) {
      return;
    }

    const rect = surfaceRef.current.getBoundingClientRect();
    const initialX = rect.width / 2 - CIRCLE_RADIUS;
    const initialY = rect.height / 2 - CIRCLE_RADIUS;

    const controls = animate(scope.current, { x: initialX, y: initialY }, { duration: 0 });
    activeAnimationRef.current = controls;
  }, [animate, scope]);

  const instruction = useMemo(() => (status === "idle" ? IDLE_MESSAGE : MOVING_MESSAGE), [status]);

  const handleSurfaceClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!surfaceRef.current || !scope.current) {
      return;
    }

    const rect = surfaceRef.current.getBoundingClientRect();
    const targetX = event.clientX - rect.left - CIRCLE_RADIUS;
    const targetY = event.clientY - rect.top - CIRCLE_RADIUS;

    setStatus("moving");
    if (rippleTimeoutRef.current) {
      window.clearTimeout(rippleTimeoutRef.current);
      rippleTimeoutRef.current = null;
    }

    setRipple({
      id: Date.now(),
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
    rippleTimeoutRef.current = window.setTimeout(() => {
      setRipple(null);
      rippleTimeoutRef.current = null;
    }, 600);

    const controls = animate(
      scope.current,
      {
        x: targetX,
        y: targetY,
      },
      {
        type: "spring",
        stiffness: 100,
        damping: 15,
        mass: 3,
      }
    );

    activeAnimationRef.current = controls;

    controls.finished.finally(() => {
      if (activeAnimationRef.current === controls) {
        setStatus("idle");
      }
    });
  };

  return (
    <div ref={surfaceRef} className="viewport" onClick={handleSurfaceClick} role="application" aria-label="Spring animation playground">
      <div className="hud" aria-live="polite">
        <p className="hud__title">Interruptible Spring Demo</p>
        <p className="hud__instruction">{instruction}</p>
        <p className="hud__hint">Spring stiffness 100 · damping 15 · mass 3</p>
      </div>

      {ripple && (
        <span
          key={ripple.id}
          className="ripple"
          style={{
            left: ripple.x,
            top: ripple.y,
          }}
        />
      )}

      <div ref={scope} className="cursor-circle" />
    </div>
  );
}

