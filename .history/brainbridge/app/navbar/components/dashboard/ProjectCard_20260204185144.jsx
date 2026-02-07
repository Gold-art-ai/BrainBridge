import Link from 'next/link';
const STATUS_STYLES = {
  idea: "bg-slate-100 text-slate-600",
  progress: "bg-blue-100 text-blue-700",
  completed: "bg-green-100 text-green-700",
  stopped: "bg-red-100 text-red-700",
};
export default function ProjectCard({ project }) {
    const {
        id,
    name,
    description,
    status,
    tech,
    updatedAt,
    } = project;
    return (
        
    )
}

