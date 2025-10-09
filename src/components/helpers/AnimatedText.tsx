"use client";
import { motion ,Variants } from "framer-motion";
const AnimatedText = ({ text }: { text: string }) => {
  const letters = text.split(""); // split into letters

  const container:Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const child = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 300 },
    },
  };

  return (
    <motion.span
      style={{ display: "inline-block" }}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {letters.map((letter, i) => (
        <motion.span
          key={i}
          variants={child as any}
          style={{ display: "inline-block" }}
        >
          {letter === " " ? "\u00A0" : letter} {/* preserve spaces */}
        </motion.span>
      ))}
    </motion.span>
  );
};
export default AnimatedText;