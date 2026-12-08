import { motion } from 'motion/react';
import TechIcon from './TechIcon';
import typescript from '../assets/images/typescript.svg';
import javascript from '../assets/images/javascript.svg';
import python from '../assets/images/python.svg';
import react from '../assets/images/react.svg';
import nextjs from '../assets/images/nextjs.svg';
import tailwind from '../assets/images/tailwindcss.svg';
import fastapi from '../assets/images/fastapi.svg';
import nodejs from '../assets/images/nodejs.svg';
import express from '../assets/images/express.svg';
import sqlServer from '../assets/images/sql-server.svg';
import mongodb from '../assets/images/mongodb.svg';
import playwright from '../assets/images/playwright.svg';
import azure from '../assets/images/azure.svg';
import docker from '../assets/images/docker.svg';
import githubActions from '../assets/images/github-actions.svg';

const techStack = [
  { name: 'TypeScript', img: typescript },
  { name: 'JavaScript', img: javascript },
  { name: 'Python', img: python },
  { name: 'React', img: react },
  { name: 'Next.js', img: nextjs, invert: true },
  { name: 'Tailwind', img: tailwind },
  { name: 'FastAPI', img: fastapi },
  { name: 'Node.js', img: nodejs },
  { name: 'Express', img: express },
  { name: 'SQL Server', img: sqlServer },
  { name: 'MongoDB', img: mongodb },
  { name: 'Playwright', img: playwright },
  { name: 'Azure', img: azure },
  { name: 'Docker', img: docker },
  { name: 'GitHub Actions', img: githubActions },
];

const TechStack = () => {
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-4">
      {techStack.map((tech, index) => (
        <motion.div
          key={tech.name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 + index * 0.05 }}
        >
          <TechIcon techName={tech.name} img={tech.img} invert={tech.invert} />
        </motion.div>
      ))}
    </div>
  );
};
export default TechStack;
