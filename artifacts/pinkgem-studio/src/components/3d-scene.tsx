import { motion } from "framer-motion";

export function Scene() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none flex items-center justify-center">
      <style>{`
        @keyframes diamondFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-22px) rotate(3deg); }
          66% { transform: translateY(-10px) rotate(-3deg); }
        }
        @keyframes diamondGlow {
          0%, 100% { filter: drop-shadow(0 0 20px rgba(244,167,195,0.5)) drop-shadow(0 0 50px rgba(183,110,121,0.3)); }
          50% { filter: drop-shadow(0 0 40px rgba(244,167,195,0.9)) drop-shadow(0 0 90px rgba(255,20,147,0.5)); }
        }
        @keyframes innerShimmer {
          0% { opacity: 0.3; transform: translate(-50%,-50%) scale(0.8) rotate(0deg); }
          50% { opacity: 0.8; transform: translate(-50%,-50%) scale(1.05) rotate(180deg); }
          100% { opacity: 0.3; transform: translate(-50%,-50%) scale(0.8) rotate(360deg); }
        }
        @keyframes outerRingPulse {
          0%, 100% { transform: translate(-50%,-50%) scale(1); opacity: 0.15; }
          50% { transform: translate(-50%,-50%) scale(1.12); opacity: 0.35; }
        }
        @keyframes facetShimmer1 {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.55; }
        }
        @keyframes facetShimmer2 {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.1; }
        }
      `}</style>

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        style={{
          animation: "diamondFloat 6s ease-in-out infinite, diamondGlow 4s ease-in-out infinite",
          position: "relative",
          width: "220px",
          height: "220px",
        }}
      >
        {/* Outer pulse ring */}
        <div style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "280px",
          height: "280px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(244,167,195,0.15) 0%, transparent 70%)",
          animation: "outerRingPulse 3s ease-in-out infinite",
        }} />

        {/* Main diamond SVG */}
        <svg
          viewBox="0 0 220 220"
          width="220"
          height="220"
          style={{ position: "relative", zIndex: 2 }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="diamondMain" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f9d0e0" />
              <stop offset="30%" stopColor="#f4a7c3" />
              <stop offset="60%" stopColor="#b76e79" />
              <stop offset="100%" stopColor="#c9a96e" />
            </linearGradient>
            <linearGradient id="diamondTop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff5f8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#f4a7c3" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="diamondLeft" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#e8a598" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#b76e79" stopOpacity="0.5" />
            </linearGradient>
            <linearGradient id="diamondRight" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#b76e79" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#8a4a55" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="diamondBottom" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#c9a96e" stopOpacity="0.4" />
            </linearGradient>
            <filter id="diamondBlur">
              <feGaussianBlur stdDeviation="1" />
            </filter>
          </defs>

          {/* Crown top facets */}
          <polygon points="110,20 60,75 110,70" fill="url(#diamondTop)" style={{ animation: "facetShimmer1 3s ease-in-out infinite" }} />
          <polygon points="110,20 160,75 110,70" fill="url(#diamondTop)" style={{ animation: "facetShimmer2 3s ease-in-out infinite", animationDelay: "0.5s" }} />

          {/* Upper left facets */}
          <polygon points="110,20 60,75 35,80" fill="url(#diamondLeft)" style={{ animation: "facetShimmer2 3.5s ease-in-out infinite" }} />
          <polygon points="35,80 60,75 110,70" fill="url(#diamondLeft)" opacity="0.7" style={{ animation: "facetShimmer1 3.5s ease-in-out infinite", animationDelay: "1s" }} />

          {/* Upper right facets */}
          <polygon points="110,20 160,75 185,80" fill="url(#diamondRight)" style={{ animation: "facetShimmer1 4s ease-in-out infinite", animationDelay: "0.3s" }} />
          <polygon points="185,80 160,75 110,70" fill="url(#diamondRight)" opacity="0.7" style={{ animation: "facetShimmer2 4s ease-in-out infinite", animationDelay: "1.3s" }} />

          {/* Center girdle */}
          <polygon points="35,80 110,70 110,80 50,100" fill="url(#diamondMain)" opacity="0.6" />
          <polygon points="185,80 110,70 110,80 170,100" fill="url(#diamondMain)" opacity="0.8" />

          {/* Pavilion (lower half) */}
          <polygon points="35,80 50,100 110,200" fill="url(#diamondLeft)" opacity="0.85" style={{ animation: "facetShimmer2 5s ease-in-out infinite", animationDelay: "0.7s" }} />
          <polygon points="50,100 110,80 110,200" fill="url(#diamondMain)" opacity="0.7" style={{ animation: "facetShimmer1 5s ease-in-out infinite", animationDelay: "1.5s" }} />
          <polygon points="110,80 170,100 110,200" fill="url(#diamondMain)" opacity="0.9" style={{ animation: "facetShimmer2 4.5s ease-in-out infinite", animationDelay: "0.2s" }} />
          <polygon points="170,100 185,80 110,200" fill="url(#diamondRight)" opacity="0.75" style={{ animation: "facetShimmer1 4.5s ease-in-out infinite", animationDelay: "1.8s" }} />

          {/* Highlight specular */}
          <polygon points="110,20 90,50 110,70 130,50" fill="white" opacity="0.45" style={{ animation: "facetShimmer1 2s ease-in-out infinite" }} />
          <ellipse cx="95" cy="42" rx="8" ry="4" fill="white" opacity="0.6" transform="rotate(-20 95 42)" style={{ animation: "facetShimmer2 2.5s ease-in-out infinite" }} />
        </svg>

        {/* Inner glow overlay */}
        <div style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "100px",
          height: "100px",
          background: "radial-gradient(circle, rgba(244,167,195,0.4) 0%, transparent 70%)",
          borderRadius: "50%",
          animation: "innerShimmer 4s ease-in-out infinite",
        }} />
      </motion.div>
    </div>
  );
}
