import { notFound } from 'next/navigation';
import ProjectView from './ProjectView';
async function getProject(id){
    return {
    id: id,
    name: "Aether Engine",
    description: "A high-performance neural processing unit designed for real-time edge computing and low-latency AI inference.",
    status: "In Progress",
    category: "AI/ML",
    github: "https://github.com/example/aether",
    projectType: "Team",
    tech: ["Python", "Rust", "TensorFlow", "C++"],
    members: ["alex_dev", "sarah_codes", "m_tech"],
    createdAt: new Date().toISOString(),
    image: null // Add a URL here to test the image hero
  };
}

export default async function Page({ params }) {
  const { id } = params;
  const project = await getProject(id);

  if (!project) {
    notFound(); // Triggers the default 404 page
  }

  return <ProjectView project={project} />;
}
}