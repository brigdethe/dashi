import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

type Corner = 'br' | 'bl' | 'tr' | 'tl';

const CORNER_STORAGE_KEY = 'zentra.assistant.corner';

const CORNER_POSITION: Record<Corner, string> = {
  br: 'bottom-5 right-5',
  bl: 'bottom-5 left-5',
  tr: 'top-5 right-5',
  tl: 'top-5 left-5',
};

function readCorner(): Corner {
  try {
    const value = window.localStorage.getItem(CORNER_STORAGE_KEY);
    return value === 'bl' || value === 'tr' || value === 'tl' || value === 'br'
      ? value
      : 'br';
  } catch {
    return 'br';
  }
}

function saveCorner(corner: Corner) {
  try {
    window.localStorage.setItem(CORNER_STORAGE_KEY, corner);
  } catch {
    // The selected corner remains available for this browser session.
  }
}

interface ZentraAssistantFaceProps {
  size?: number;
}

const POINTER_REACH = 260;
const EYE_TRAVEL = 38;
const SMILE_PROXIMITY = 210;
const ASSISTANT_SIZE = 60;
const MOUTH_Y = 214;
const MOUTH_DEPTH = 34;

const clamp = (value: number) => Math.max(0, Math.min(1, value));

const ZentraAssistantFace: React.FC<ZentraAssistantFaceProps> = ({
  size = ASSISTANT_SIZE,
}) => {
  const hostRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const mouth = host.querySelector<SVGPathElement>('.zentra-bloub-smile');

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const applyPointerPosition = () => {
      frame = 0;
      const bounds = host.getBoundingClientRect();
      if (bounds.width === 0) return;

      const dx = pointerX - (bounds.left + bounds.width / 2);
      const dy = pointerY - (bounds.top + bounds.height / 2);
      const distance = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx);
      const reach = Math.min(1, distance / POINTER_REACH);
      const nearness = clamp(
        (SMILE_PROXIMITY - distance) /
          (SMILE_PROXIMITY - bounds.width / 2),
      );

      host.style.setProperty(
        '--zentra-bloub-eye-x',
        `${(Math.cos(angle) * reach * EYE_TRAVEL).toFixed(2)}px`,
      );
      host.style.setProperty(
        '--zentra-bloub-eye-y',
        `${(Math.sin(angle) * reach * EYE_TRAVEL).toFixed(2)}px`,
      );
      host.style.setProperty(
        '--zentra-bloub-near',
        nearness.toFixed(3),
      );
      mouth?.setAttribute(
        'd',
        `M140 ${MOUTH_Y} Q172 ${(MOUTH_Y + MOUTH_DEPTH * nearness).toFixed(2)} 204 ${MOUTH_Y}`,
      );
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      host.classList.add('is-watching');
      if (!frame) frame = window.requestAnimationFrame(applyPointerPosition);
    };

    const handlePointerLeave = () => {
      host.style.setProperty('--zentra-bloub-eye-x', '0px');
      host.style.setProperty('--zentra-bloub-eye-y', '0px');
      host.style.setProperty('--zentra-bloub-near', '0');
      mouth?.setAttribute(
        'd',
        `M140 ${MOUTH_Y} Q172 ${MOUTH_Y} 204 ${MOUTH_Y}`,
      );
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <span
      ref={hostRef}
      className="zentra-bloub"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <style>{ASSISTANT_FACE_CSS}</style>
      <svg
        viewBox="0 0 320 320"
        width={size}
        height={size}
        focusable="false"
        aria-hidden="true"
      >
        <g className="zentra-bloub-body">
          <circle
            cx="160"
            cy="160"
            r="160"
            fill="#0A0A0C"
          />
          <g className="zentra-bloub-track">
            <g className="zentra-bloub-eyes">
              <rect
                className="zentra-bloub-eye zentra-bloub-eye-left"
                x="128"
                y="110"
                width="25"
                height="60"
                rx="12.5"
                fill="#FAFAFA"
              />
              <rect
                className="zentra-bloub-eye zentra-bloub-eye-right"
                x="190"
                y="107"
                width="23"
                height="59"
                rx="11.5"
                fill="#FAFAFA"
              />
            </g>
            <path
              className="zentra-bloub-smile"
              d="M140 214 Q172 214 204 214"
              fill="none"
              stroke="#FAFAFA"
              strokeWidth="11"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </span>
  );
};

export interface ZentraAssistantTriggerProps {
  onActivate?: () => void;
}

/** Animated, draggable assistant trigger; panel behavior is intentionally external. */
export const ZentraAssistantTrigger: React.FC<
  ZentraAssistantTriggerProps
> = ({ onActivate }) => {
  const [corner, setCorner] = useState<Corner>(readCorner);
  const [dragging, setDragging] = useState(false);
  const draggedRef = useRef(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  const handleDragEnd = () => {
    const bounds = triggerRef.current?.getBoundingClientRect();
    setDragging(false);
    if (!bounds) return;

    const vertical = bounds.top + bounds.height / 2 < window.innerHeight / 2
      ? 't'
      : 'b';
    const horizontal = bounds.left + bounds.width / 2 < window.innerWidth / 2
      ? 'l'
      : 'r';
    const nextCorner = `${vertical}${horizontal}` as Corner;
    setCorner(nextCorner);
    saveCorner(nextCorner);
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-[70]">
      <div
        className={`pointer-events-auto absolute ${CORNER_POSITION[corner]}`}
      >
        <motion.button
          ref={triggerRef}
          type="button"
          drag={!reducedMotion}
          dragMomentum={false}
          dragSnapToOrigin
          whileDrag={reducedMotion ? undefined : { scale: 1.04 }}
          onDragStart={() => {
            draggedRef.current = true;
            setDragging(true);
          }}
          onDragEnd={handleDragEnd}
          whileTap={reducedMotion ? undefined : { scale: dragging ? 1 : 0.94 }}
          onClick={() => {
            if (draggedRef.current) {
              draggedRef.current = false;
              return;
            }
            onActivate?.();
          }}
          aria-label="Open assistant"
          className={`zentra-bloub-trigger relative grid size-[60px] place-items-center rounded-full shadow-[0_24px_60px_-12px_rgba(10,10,12,0.28),0_6px_16px_-8px_rgba(10,10,12,0.2)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-white active:cursor-grabbing ${dragging ? 'is-dragging' : ''}`}
          style={{ cursor: dragging ? 'grabbing' : 'grab' }}
        >
          <ZentraAssistantFace size={ASSISTANT_SIZE} />
        </motion.button>
      </div>
    </div>
  );
};

const ASSISTANT_FACE_CSS = `
@property --zentra-bloub-near {
  syntax: '<number>';
  inherits: true;
  initial-value: 0;
}

.zentra-bloub {
  display: block;
  line-height: 0;
  --zentra-bloub-eye-x: 0px;
  --zentra-bloub-eye-y: 0px;
}

.zentra-bloub svg { display: block; overflow: visible; }
.zentra-bloub-body {
  transform-box: fill-box;
  transform-origin: center;
  transition: transform 280ms cubic-bezier(.2, 1.35, .35, 1);
}
.zentra-bloub-eye { transform-box: fill-box; transform-origin: center; }
.zentra-bloub-eye-left { animation: zentra-bloub-blink 5.4s ease-in-out infinite; }
.zentra-bloub-eye-right {
  animation: zentra-bloub-blink 5.4s ease-in-out infinite;
  animation-delay: 40ms;
}
.zentra-bloub-eyes {
  animation: zentra-bloub-glance 9s ease-in-out infinite;
  transform-box: fill-box;
  transform-origin: center;
}
.zentra-bloub.is-watching .zentra-bloub-eyes { animation: none; }
.zentra-bloub-track {
  transform: translate(
    var(--zentra-bloub-eye-x),
    var(--zentra-bloub-eye-y)
  );
  transition: transform 140ms cubic-bezier(.22, .9, .3, 1);
}
.zentra-bloub-smile {
  opacity: 1;
}

@keyframes zentra-bloub-blink {
  0%, 86%, 100% { transform: scaleY(1); }
  88% { transform: scaleY(.08); }
  90% { transform: scaleY(1); }
  93% { transform: scaleY(.08); }
  95% { transform: scaleY(1); }
}

@keyframes zentra-bloub-glance {
  0%, 100% { transform: translateX(0); }
  30%, 42% { transform: translateX(12px); }
  62%, 74% { transform: translateX(-12px); }
}

.zentra-bloub-trigger:hover .zentra-bloub {
  --zentra-bloub-near: 1;
}
.zentra-bloub-trigger:hover .zentra-bloub-body {
  transform: scaleX(1.07) scaleY(1.04);
}
.zentra-bloub-trigger.is-dragging .zentra-bloub-body {
  transform: scaleX(.92) scaleY(1.08);
}
.zentra-bloub-trigger:active .zentra-bloub-body {
  transform: scaleX(1.1) scaleY(.86);
}

@media (prefers-reduced-motion: reduce) {
  .zentra-bloub-eye,
  .zentra-bloub-eyes {
    animation: none !important;
  }
  .zentra-bloub-body,
  .zentra-bloub-track,
  .zentra-bloub-smile {
    transition: none !important;
  }
  .zentra-bloub-track { transform: none !important; }
}
`;
