import { Fragment, useEffect, useRef, useState, type RefObject } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";

const FOLLOW_SPRING = { stiffness: 160, damping: 22, mass: 0.6 };
const REACH_PX = 160;
const WEIGHT_LIGHT = 460;
const WEIGHT_HEAVY = 760;
const OPACITY_LIGHT = 0.8;
const REST_PRESSURE = 0.5;

type PointerMotion = {
  x: MotionValue<number>;
  y: MotionValue<number>;
  steering: MotionValue<number>;
  reduce: MotionValue<number>;
};

function usePointer(ref: RefObject<HTMLElement | null>): PointerMotion {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const steering = useMotionValue(0);
  const reduce = useMotionValue(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    reduce.set(shouldReduceMotion ? 1 : 0);
  }, [reduce, shouldReduceMotion]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      const box = element.getBoundingClientRect();
      rawX.set(event.clientX - box.left);
      rawY.set(event.clientY - box.top);
      steering.set(1);
    };
    const handleLeave = () => steering.set(0);

    element.addEventListener("pointermove", handleMove);
    element.addEventListener("pointerleave", handleLeave);
    return () => {
      element.removeEventListener("pointermove", handleMove);
      element.removeEventListener("pointerleave", handleLeave);
    };
  }, [rawX, rawY, ref, steering]);

  return {
    x: useSpring(rawX, FOLLOW_SPRING),
    y: useSpring(rawY, FOLLOW_SPRING),
    steering,
    reduce,
  };
}

type LetterProps = PointerMotion & {
  char: string;
  containerRef: RefObject<HTMLElement | null>;
  epoch: number;
};

function PressureLetter({ char, x, y, steering, reduce, containerRef, epoch }: LetterProps) {
  const letterRef = useRef<HTMLSpanElement>(null);
  const center = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const measure = () => {
      const letter = letterRef.current?.getBoundingClientRect();
      const container = containerRef.current?.getBoundingClientRect();
      if (!letter || !container) return;
      center.current = {
        x: letter.left - container.left + letter.width / 2,
        y: letter.top - container.top + letter.height / 2,
      };
    };
    measure();
    let cancelled = false;
    void document.fonts.ready.then(() => {
      if (!cancelled) measure();
    });
    window.addEventListener("resize", measure);
    return () => {
      cancelled = true;
      window.removeEventListener("resize", measure);
    };
  }, [containerRef, epoch]);

  const pressure = useTransform(() => {
    if (steering.get() === 0 || reduce.get() === 1) return REST_PRESSURE;
    const distance = Math.hypot(x.get() - center.current.x, y.get() - center.current.y);
    const closeness = Math.max(0, 1 - distance / REACH_PX);
    return closeness * closeness;
  });
  const fontWeight = useTransform(pressure, [0, 1], [WEIGHT_LIGHT, WEIGHT_HEAVY]);
  const opacity = useTransform(pressure, [0, 1], [OPACITY_LIGHT, 1]);

  return (
    <motion.span ref={letterRef} className="pressure-letter" style={{ fontWeight, opacity }}>
      {char}
    </motion.span>
  );
}

type PressureHeadlineProps = {
  text: string;
  containerRef: RefObject<HTMLDivElement | null>;
};

export function PressureHeadline({ text, containerRef }: PressureHeadlineProps) {
  const pointer = usePointer(containerRef);
  const [epoch, setEpoch] = useState(0);
  const mark = text.endsWith(".") ? "." : "";
  const body = mark ? text.slice(0, -1) : text;
  const words = body.split(" ");

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const remeasure = () => setEpoch((value) => value + 1);
    element.addEventListener("pointerenter", remeasure);
    return () => element.removeEventListener("pointerenter", remeasure);
  }, [containerRef]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => {
          const isLast = wordIndex === words.length - 1;
          return (
            <Fragment key={`${word}-${wordIndex}`}>
              {wordIndex > 0 ? " " : null}
              <span className="pressure-word">
                {Array.from(word).map((char, charIndex) => (
                  <PressureLetter
                    key={charIndex}
                    char={char}
                    containerRef={containerRef}
                    epoch={epoch}
                    {...pointer}
                  />
                ))}
                {isLast && mark ? <span className="accent-period pressure-mark">{mark}</span> : null}
              </span>
            </Fragment>
          );
        })}
      </span>
    </>
  );
}
