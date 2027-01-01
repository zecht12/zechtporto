import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(useGSAP, ScrollTrigger, Flip, ScrollToPlugin);

// Layout uses svh, so a phone's address bar showing or hiding needs no recalculation.
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, useGSAP, Flip, ScrollTrigger };

/** Keep in step with the `stage` variant in globals.css. */
export const STAGE_QUERY =
  "(min-width: 768px) and (min-height: 540px) and (prefers-reduced-motion: no-preference), (max-width: 767px) and (min-height: 480px) and (orientation: portrait) and (prefers-reduced-motion: no-preference)";
