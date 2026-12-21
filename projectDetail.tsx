import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";

function ProjectDetail() {

  const { id } = useParams<{ id: string }>();

  const project = projects.find(
    (item) => item.id === Number(id)
  );

  if (!project) {
    return (
      <div className="not-found">

        <h1>Project Not Found</h1>

        <p>
          The requested project does not exist.
        </p>

        <Link to="/" className="view-button">
          Back to Projects
        </Link>

      </div>
    );
  }

  return (
    <div className="detail-container">

      <Link to="/" className="back-link">
        ← Back to Projects
      </Link>

      <div className="detail-card">

        <span className="category">
          {project.category}
        </span>

        <h1>{project.name}</h1>

        <p className="detail-description">
          {project.description}
        </p>

        <div className="detail-info">

          <h3>Project Information</h3>

          <p>
            <strong>Project ID:</strong> {project.id}
          </p>

          <p>
            <strong>Category:</strong> {project.category}
          </p>

          <p>
            <strong>Duration:</strong> {project.duration}
          </p>

          <h3>Technologies Used</h3>

          <div className="technology-list">

            {project.technology.map((tech) => (
              <span key={tech}>
                {tech}
              </span>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProjectDetail;
