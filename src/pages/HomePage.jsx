import TechStack from '../components/TechStack';
import { motion } from 'motion/react';

const buttonClass =
  'relative overflow-hidden p-3 border border-melon text-melon font-semibold group rounded-lg';

const ButtonLink = ({ children, ...props }) => (
  <a className={buttonClass} {...props}>
    <span className="relative z-10 transition-all duration-300 group-hover:text-black">
      {children}
    </span>
    <span className="absolute left-0 top-0 h-full w-0 bg-melon transition-all duration-300 ease-in-out group-hover:w-full"></span>
  </a>
);

const HomePage = () => {
  return (
    <section className="min-h-screen py-10 flex items-center justify-center">
      <div className="w-full flex justify-center gap-10 xl:justify-between items-center xl:flex-row flex-col">
        <motion.div
          className="max-w-4xl"
          initial={{ opacity: 0, x: '-100%' }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-uranian-blue text-5xl lg:text-7xl font-bold mb-1 xl:mb-3">
            Dustin Van
          </h1>
          <p className="text-air-blue text-3xl lg:text-5xl font-bold mb-3 xl:mb-8">
            Full Stack Developer
          </p>
          <p className="text-air-blue max-w-lg text-lg">
            I build full-stack web apps end to end, from the interface to the
            API, database, and deployment.
          </p>
          <div className="flex gap-4 mt-6 xl:mt-12">
            <ButtonLink href="mailto:dustinvans7@gmail.com">
              Get In Touch
            </ButtonLink>
          </div>
        </motion.div>
        <TechStack />
      </div>
    </section>
  );
};
export default HomePage;
