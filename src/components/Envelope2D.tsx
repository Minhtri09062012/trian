import { motion } from 'motion/react';

interface Envelope2DProps {
  opening: boolean;
  onOpen: () => void;
}

export function Envelope2D({ opening, onOpen }: Envelope2DProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 14 }}
      animate={
        opening
          ? { opacity: 0, scale: 1.06, y: 40 }
          : { opacity: 1, scale: 1, y: 0 }
      }
      transition={{ duration: opening ? 0.75 : 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-col items-center justify-center"
    >
      <button
        type="button"
        onClick={onOpen}
        disabled={opening}
        aria-label="Mở phong thư 9A2"
        className="group relative cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-amber-400"
      >
        <svg
          viewBox="0 0 520 340"
          className="h-auto w-[min(86vw,480px)] drop-shadow-[0_28px_50px_rgba(0,0,0,0.65)] transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.015]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="envBodyGrad" x1="0" y1="0" x2="520" y2="340" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1e5365" />
              <stop offset="55%" stopColor="#16404f" />
              <stop offset="100%" stopColor="#10303c" />
            </linearGradient>
            <linearGradient id="envPocketGrad" x1="260" y1="120" x2="260" y2="340" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1b4b5c" />
              <stop offset="100%" stopColor="#123542" />
            </linearGradient>
            <linearGradient id="goldEdgeGrad" x1="0" y1="0" x2="520" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#b8832c" />
              <stop offset="50%" stopColor="#f0cf80" />
              <stop offset="100%" stopColor="#b8832c" />
            </linearGradient>
            <radialGradient id="waxGrad" cx="42%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#d94432" />
              <stop offset="58%" stopColor="#9e2116" />
              <stop offset="100%" stopColor="#651009" />
            </radialGradient>
            <filter id="sealShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#040b0e" floodOpacity="0.6" />
            </filter>
            <filter id="flapShadow" x="-10%" y="-10%" width="120%" height="130%">
              <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#040b0e" floodOpacity="0.45" />
            </filter>
          </defs>

          <rect
            x="16"
            y="18"
            width="488"
            height="304"
            rx="14"
            fill="url(#envBodyGrad)"
            stroke="url(#goldEdgeGrad)"
            strokeWidth="2"
          />

          <path d="M18 32L260 198L18 308V32Z" fill="#143a47" opacity="0.7" />
          <path d="M502 32L260 198L502 308V32Z" fill="#123642" opacity="0.75" />
          <path
            d="M22 320L248 164C255 159 265 159 272 164L498 320H22Z"
            fill="url(#envPocketGrad)"
            stroke="#c99c45"
            strokeOpacity="0.38"
            strokeWidth="1.2"
          />

          <path
            d="M20 26L260 192L500 26"
            stroke="url(#goldEdgeGrad)"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />

          <motion.g
            style={{ transformOrigin: '260px 20px' }}
            animate={opening ? { scaleY: -0.75, opacity: 0.4 } : { scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            filter="url(#flapShadow)"
          >
            <path
              d="M20 22C20 19 22 18 26 18H494C498 18 500 19 500 22L274 202C265 209 255 209 246 202L20 22Z"
              fill="#1c4d5e"
              stroke="url(#goldEdgeGrad)"
              strokeWidth="1.8"
            />
            <path
              d="M36 28L252 192C257 196 263 196 268 192L484 28"
              stroke="#e8c476"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
          </motion.g>

          <motion.g
            style={{ transformOrigin: '260px 194px' }}
            animate={opening ? { scale: 0.6, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            filter="url(#sealShadow)"
          >
            <path
              d="M260 144 C272 143 283 149 292 155 C301 162 309 173 310 186 C311 198 307 211 300 222 C292 233 279 242 266 243 C253 244 239 239 228 231 C217 223 209 211 209 197 C209 183 214 169 224 159 C233 149 247 145 260 144 Z"
              fill="url(#waxGrad)"
            />
            <circle cx="260" cy="194" r="39" fill="none" stroke="#f0cc75" strokeOpacity="0.72" strokeWidth="2.2" />
            <circle cx="260" cy="194" r="34" fill="none" stroke="#5b0f08" strokeOpacity="0.55" strokeWidth="1.5" />
            <text
              x="260"
              y="204"
              textAnchor="middle"
              fill="#fce29c"
              fontFamily="'Cormorant Garamond', Georgia, serif"
              fontWeight="700"
              fontSize="36"
              letterSpacing="1"
            >
              9A2
            </text>
          </motion.g>
        </svg>
      </button>

      <p className="mt-5 text-xs tracking-wide text-[#a7bec7]">
        Nhấn vào dấu sáp <span className="font-semibold text-[#e6be6a]">9A2</span> để mở thiệp
      </p>
    </motion.div>
  );
}
