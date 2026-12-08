import { motion } from 'motion/react';
import { faAngleRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Project = ({
  name,
  year,
  description,
  link,
  number,
  techStack,
  image,
}) => {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noreferrer"
      className="rounded-xl p-2 hover:bg-air-blue/20 transition-colors duration-300 flex flex-col"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <img
        src={image}
        alt={`Screenshot of ${name}`}
        width="960"
        height="583"
        loading="lazy"
        className="w-full aspect-[960/583] object-cover object-top rounded-lg border border-air-blue/40"
      />
      <h3 className="text-2xl font-semibold text-melon mt-4">
        {String(number).padStart(2, '0')} {name}
        <span className="text-lg font-normal text-air-blue ml-3">{year}</span>
      </h3>
      <p className="text-lg text-air-blue my-2">{description}</p>
      <p className="text-air-blue my-2">Built with: {techStack.join(' · ')}</p>
      <p className="text-uranian-blue mt-auto pt-2">
        Live website
        <FontAwesomeIcon icon={faAngleRight} className="ml-2" />
      </p>
    </motion.a>
  );
};
export default Project;
