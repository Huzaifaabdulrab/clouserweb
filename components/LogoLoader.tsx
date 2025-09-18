"use client";
import { motion } from "framer-motion";

const positions = [
  { x: 0, y: -12 },  // Top
  { x: 12, y: 0 },   // Right
  { x: 0, y: 12 },   // Bottom
  { x: -12, y: 0 },  // Left
];

export default function LogoLoader() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
      className="relative w-14 h-14 flex items-center justify-center rounded-full bg-[#26867d]"
    >
        
      {positions.map((pos, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: i * 0.2, duration: 0.5 }}
          className="absolute w-2 h-2 bg-white rotate-45"
          style={{
            marginTop: pos.y,
            marginLeft: pos.x,
          }}
        />
      ))}
    </motion.div>
  );
}
