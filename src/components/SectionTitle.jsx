import { motion } from 'motion/react';

const SectionTitle = ({ children }) => {
  return (
    <motion.div
      className="flex justify-center mb-10"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <h2 className="text-uranian-blue text-4xl sm:text-5xl relative inline-block">
        <span className="z-10 relative font-bold">{children}</span>
        <span className="absolute w-45 h-5 bg-melon -right-5 sm:-right-10 bottom-0 z-0 opacity-35"></span>
      </h2>
    </motion.div>
  );
};
export default SectionTitle;
