import { motion } from "framer-motion";

const MotionReveal = ({
  children,
  delay = 0,
  y = 14,
  once = true,
  className,
}) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
};

export default MotionReveal;
