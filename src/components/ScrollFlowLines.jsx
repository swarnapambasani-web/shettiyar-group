import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * ScrollFlowLines
 *
 * Ultra-subtle, faded ambient silk lines that drift smoothly along the scroll axis
 * paired with a hairline top reading-progress bar that connects the entire page flow.
 */
export function ScrollFlowLines() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 22,
    restDelta: 0.001,
  });

  const yLayerA = useTransform(smoothProgress, [0, 1], ['-6%', '9%']);
  const yLayerB = useTransform(smoothProgress, [0, 1], ['8%', '-10%']);
  const xLayerA = useTransform(smoothProgress, [0, 1], ['-4%', '5%']);
  const xLayerB = useTransform(smoothProgress, [0, 1], ['5%', '-5%']);

  const dashFlowPulseA = useTransform(smoothProgress, [0, 1], [640, -1400]);
  const dashFlowPulseB = useTransform(smoothProgress, [0, 1], [-420, 1300]);
  const dashFlowPulseC = useTransform(smoothProgress, [0, 1], [320, -1100]);

  return (
    <>
      {!prefersReduced && (
        <motion.div
          className="scroll-progress-bar"
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
        />
      )}

      <div className="scroll-flow-backdrop" aria-hidden="true">
        <svg
          className="scroll-flow-svg"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <linearGradient id="sgFlowGoldA" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c9a13b" stopOpacity="0.02" />
              <stop offset="22%" stopColor="#e5c77a" stopOpacity="0.14" />
              <stop offset="50%" stopColor="#c9a13b" stopOpacity="0.06" />
              <stop offset="78%" stopColor="#e5c77a" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#c9a13b" stopOpacity="0.02" />
            </linearGradient>

            <linearGradient id="sgFlowGoldB" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9b7822" stopOpacity="0.02" />
              <stop offset="28%" stopColor="#e5c77a" stopOpacity="0.13" />
              <stop offset="55%" stopColor="#c9a13b" stopOpacity="0.05" />
              <stop offset="82%" stopColor="#e5c77a" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#c9a13b" stopOpacity="0.02" />
            </linearGradient>

            <linearGradient id="sgFlowPulse" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#e5c77a" stopOpacity="0" />
              <stop offset="50%" stopColor="#e5c77a" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#c9a13b" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Group A: Upper & mid soft faded ribbons */}
          <motion.g
            style={prefersReduced ? undefined : { y: yLayerA, x: xLayerA }}
          >
            <path
              d="M -160 155 C 200 45, 510 315, 865 185 C 1155 80, 1360 250, 1620 130"
              stroke="url(#sgFlowGoldA)"
              strokeWidth="1.15"
            />
            <path
              d="M -160 205 C 230 95, 535 355, 890 230 C 1185 130, 1380 290, 1620 180"
              stroke="url(#sgFlowGoldB)"
              strokeWidth="0.8"
            />
            <path
              d="M -160 255 C 255 150, 560 395, 915 275 C 1210 180, 1400 330, 1620 235"
              stroke="url(#sgFlowGoldA)"
              strokeWidth="0.6"
            />
            <motion.path
              d="M -160 155 C 200 45, 510 315, 865 185 C 1155 80, 1360 250, 1620 130"
              stroke="url(#sgFlowPulse)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="240 960"
              style={prefersReduced ? undefined : { strokeDashoffset: dashFlowPulseA }}
            />
          </motion.g>

          {/* Group B: Mid & lower flowing curves counter-drifting */}
          <motion.g
            style={prefersReduced ? undefined : { y: yLayerB, x: xLayerB }}
          >
            <path
              d="M -160 525 C 185 655, 520 395, 870 530 C 1175 645, 1375 435, 1620 555"
              stroke="url(#sgFlowGoldB)"
              strokeWidth="1.15"
            />
            <path
              d="M -160 575 C 215 705, 545 450, 900 580 C 1200 690, 1395 485, 1620 605"
              stroke="url(#sgFlowGoldA)"
              strokeWidth="0.8"
            />
            <path
              d="M -160 755 C 250 650, 595 855, 955 730 C 1235 635, 1410 790, 1620 705"
              stroke="url(#sgFlowGoldA)"
              strokeWidth="1"
            />
            <motion.path
              d="M -160 525 C 185 655, 520 395, 870 530 C 1175 645, 1375 435, 1620 555"
              stroke="url(#sgFlowPulse)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="250 980"
              style={prefersReduced ? undefined : { strokeDashoffset: dashFlowPulseB }}
            />
            <motion.path
              d="M -160 755 C 250 650, 595 855, 955 730 C 1235 635, 1410 790, 1620 705"
              stroke="url(#sgFlowPulse)"
              strokeWidth="1.45"
              strokeLinecap="round"
              strokeDasharray="200 920"
              style={prefersReduced ? undefined : { strokeDashoffset: dashFlowPulseC }}
            />
          </motion.g>
        </svg>
      </div>
    </>
  );
}
