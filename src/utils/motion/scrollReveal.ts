const DEFAULT_DURATION: number = 0.5;
const DEFAULT_EASING: string = "ease-out";
const DEFAULT_DISTANCE: number = 50;
const DEFAULT_VIEW: number = 0.05;
const DEFAULT_ONCE: boolean = true;

function fadeUp(
  once: boolean = DEFAULT_ONCE,
  duration: number = DEFAULT_DURATION,
  top: number = DEFAULT_DISTANCE,
  easing: string = DEFAULT_EASING,
): object {
  return {
    initial: { opacity: 0, y: top },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: once, amount: DEFAULT_VIEW },
    transition: { duration: duration, ease: easing },
  };
}

function fadeRight(
  once: boolean = DEFAULT_ONCE,
  duration: number = DEFAULT_DURATION,
  top: number = DEFAULT_DISTANCE,
  easing: string = DEFAULT_EASING,
): object {
  return {
    initial: { opacity: 0, x: top },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: once, amount: DEFAULT_VIEW },
    transition: { duration: duration, ease: easing },
  };
}

function fadeDown(
  once: boolean = DEFAULT_ONCE,
  duration: number = DEFAULT_DURATION,
  down: number = DEFAULT_DISTANCE,
  easing: string = DEFAULT_EASING,
): object {
  return {
    initial: { opacity: 0, y: -down },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: once, amount: DEFAULT_VIEW },
    transition: { duration: duration, ease: easing },
  };
}

function fadeOut(
  once: boolean = DEFAULT_ONCE,
  duration: number = DEFAULT_DURATION,
  easing: string = DEFAULT_EASING,
): object {
  return {
    initial: { opacity: 0, scale: 0.9 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: once, amount: DEFAULT_VIEW },
    transition: { duration: duration, ease: easing },
  };
}
function fadeIn(
  once: boolean = DEFAULT_ONCE,
  duration: number = DEFAULT_DURATION,
  easing: string = DEFAULT_EASING,
): object {
  return {
    initial: { opacity: 0, scale: 1.05 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: once, amount: DEFAULT_VIEW },
    transition: { duration: duration, ease: easing },
  };
}
export { fadeUp, fadeOut, fadeIn, fadeDown, fadeRight };
