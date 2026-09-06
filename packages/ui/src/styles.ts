/**
 * Shared animation primitives.
 *
 * The animation shorthands compose their durations and easings from MOTION
 * tokens, so timings stay a single source of truth:
 * MOTION.duration.sheet=320ms + easing.standard resolves to
 * "sheetUp .32s cubic-bezier(.3,.8,.3,1)".
 */
import { MOTION } from "@rukin/tokens";

export const keyframes = `
  @keyframes sheetUp { from { transform: translateY(100%) } to { transform: none } }
  @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
  @keyframes popIn { from { opacity: 0; transform: translateY(-4px) } to { opacity: 1; transform: none } }
  @keyframes spin { to { transform: rotate(360deg) } }
  @keyframes shimmer { from { background-position: 100% 0 } to { background-position: 0 0 } }
  @keyframes progressSlide { from { left: -40% } to { left: 100% } }
  @keyframes drawerRight { from { transform: translateX(100%) } to { transform: none } }
  @keyframes drawerLeft { from { transform: translateX(-100%) } to { transform: none } }
  @keyframes drawerTop { from { transform: translateY(-100%) } to { transform: none } }
  @keyframes drawerBottom { from { transform: translateY(100%) } to { transform: none } }
`;

export const ANIM = {
  sheetUp: `sheetUp ${MOTION.duration.sheet} ${MOTION.easing.standard}`,
  fadeIn: `fadeIn ${MOTION.duration.fade} ${MOTION.easing.ease}`,
  popIn: `popIn ${MOTION.duration.pop} ${MOTION.easing.ease}`,
  spin: "spin 0.7s linear infinite",
  shimmer: "shimmer 1.4s ease infinite",
  progressSlide: "progressSlide 1.1s cubic-bezier(0.4, 0, 0.2, 1) infinite",
  drawerRight: `drawerRight ${MOTION.duration.sheet} ${MOTION.easing.standard}`,
  drawerLeft: `drawerLeft ${MOTION.duration.sheet} ${MOTION.easing.standard}`,
  drawerTop: `drawerTop ${MOTION.duration.sheet} ${MOTION.easing.standard}`,
  drawerBottom: `drawerBottom ${MOTION.duration.sheet} ${MOTION.easing.standard}`,
} as const;
