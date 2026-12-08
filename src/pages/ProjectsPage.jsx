import Project from '../components/Project';
import SectionTitle from '../components/SectionTitle';
import usaNails from '../assets/images/usa-nails.webp';
import elevateCode from '../assets/images/elevate-code.webp';

const projects = [
  {
    name: 'USA Nails',
    year: 2025,
    description:
      'Mobile-first appointment scheduler for a beauty salon: pick services, staff, and an open time slot',
    link: 'https://usa-nails.vercel.app/',
    techStack: ['TypeScript', 'React', 'Express', 'MongoDB', 'Tailwind'],
    image: usaNails,
  },
  {
    name: 'ElevateCode',
    year: 2025,
    description: 'Landing page for a software consulting company',
    link: 'https://elevate-code.vercel.app/',
    techStack: ['React', 'Tailwind'],
    image: elevateCode,
  },
];

const ProjectsPage = () => {
  return (
    <section className="py-16 max-w-4xl mx-auto">
      <SectionTitle>Projects</SectionTitle>
      <div className="grid sm:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <Project key={project.name} number={index + 1} {...project} />
        ))}
      </div>
    </section>
  );
};
export default ProjectsPage;
