export default function ProjectCard({ project }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-6 w-full sm:w-80">
      <img
        src={project.image}
        alt={project.title}
        className="text-black rounded-lg mb-4"
      />
      <h3 className="text-2xl font-semibold mb-2 text-gray-800">{project.title}</h3>
      <p className="text-gray-600 mb-4">{project.description}</p>
      <p className="text-sm text-gray-500">{project.tech}</p>
      <div className="flex gap-4 mt-3">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline font-medium"
        >
          GitHub
        </a>

        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-600 hover:underline font-medium"
        >
          Live
        </a>
      </div>
    </div>
  );
}