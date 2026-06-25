import { motion } from "framer-motion";

function Particles() {
  return (
    <>
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={i}
          className="
            fixed
            w-2
            h-2
            rounded-full
            bg-cyan-400
            opacity-30
            pointer-events-none
            z-0
          "
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, 50, 0],
          }}
          transition={{
            duration: 10 + i,
            repeat: Infinity,
          }}
        />
      ))}
    </>
  );
}

export default Particles;