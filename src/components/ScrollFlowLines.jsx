import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * ScrollFlowLines
 *
 * Full-viewport ambient SVG backdrop whose layered metallic-gold contour ribbons
 * glide, shift, and flow smoothly along the scroll axis behind page sections.
 */
export function ScrollFlowLines() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 22,
    restDelta: 0.001,
  });

  const yLayerA = useTransform(smoothProgress, [0, 1], ['-7%', '11%']);
  const yLayerB = useTransform(smoothProgress, [0, 1], ['9%', '-12%']);
  const xLayerA = useTransform(smoothProgress, [0, 1], ['-5%', '6%']);
  const xLayerB = useTransform(smoothProgress, [0, 1], ['6%', '-6%']);

  const dashFlowPulseA = useTransform(smoothProgress, [0, 1], [640, -1400]);
  const dashFlowPulseB = useTransform(smoothProgress, [0, 1], [-420, 1300]);
  const dashFlowPulseC = useTransform(smoothProgress, [0, 1], [320, -1100]);

  return (
    <div className="scroll-flow-backdrop" aria-hidden="true">
      <svg
        className="scroll-flow-svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="sgFlowGoldA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c9a13b" stopOpacity="0.06" />
            <stop offset="32%" stopColor="#e5c77a" stopOpacity="0.32" />
            <stop offset="68%" stopColor="#c9a13b" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#c9a13b" stopOpacity="0.06" />
          </linearGradient>

          <linearGradient id="sgFlowGoldB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#9b7822" stopOpacity="0.06" />
            <stop offset="50%" stopColor="#e5c77a" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#c9a13b" stopOpacity="0.06" />
          </linearGradient>

          <linearGradient id="sgFlowPulse" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e5c77a" stopOpacity="0" />
            <stop offset="50%" stopColor="#e5c77a" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#c9a13b" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Group A: Upper & mid continuous sweeping ribbons */}
        <motion.g
          style={prefersReduced ? undefined : { y: yLayerA, x: xLayerA }}
        >
          <path
            d="M -160 155 C 200 45, 510 315, 865 185 C 1155 80, 1360 250, 1620 130"
            stroke="url(#sgFlowGoldA)"
            strokeWidth="1.25"
          />
          <path
            d="M -160 205 C 230 95, 535 355, 890 230 C 1185 130, 1380 290, 1620 180"
            stroke="url(#sgFlowGoldB)"
            strokeWidth="0.85"
          />
          <path
            d="M -160 255 C 255 150, 560 395, 915 275 C 1210 180, 1400 330, 1620 235"
            stroke="url(#sgFlowGoldA)"
            strokeWidth="0.65"
          />
          <motion.path
            d="M -160 155 C 200 45, 510 315, 865 185 C 1155 80, 1360 250, 1620 130"
            stroke="url(#sgFlowPulse)"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeDasharray="210 960"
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
            strokeWidth="1.3"
          />
          <path
            d="M -160 575 C 215 705, 545 450, 900 580 C 1200 690, 1395 485, 1620 605"
            stroke="url(#sgFlowGoldA)"
            strokeWidth="0.9"
          />
          <path
            d="M -160 755 C 250 650, 595 855, 955 730 C 1235 635, 1410 790, 1620 705"
            stroke="url(#sgFlowGoldA)"
            strokeWidth="1.15"
          />
          <motion.path
            d="M -160 525 C 185 655, 520 395, 870 530 C 1175 645, 1375 435, 1620 555"
            stroke="url(#sgFlowPulse)"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeDasharray="220 980"
            style={prefersReduced ? undefined : { strokeDashoffset: dashFlowPulseB }}
          />
          <motion.path
            d="M -160 755 C 250 650, 595 855, 955 730 C 1235 635, 1410 790, 1620 705"
            stroke="url(#sgFlowPulse)"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeDasharray="180 920"
            style={prefersReduced ? undefined : { strokeDashoffset: dashFlowPulseC }}
          />
        </motion.g>
      </svg>
    </div>
  );
}
