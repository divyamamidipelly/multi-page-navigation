import { Link } from "react-router-dom";
import { projects } from "../data/projects";

function ProjectList() {
  return (
    <div className="page-container">

      <div className="page-heading">
        <h1>Our Projects</h1>
        <p>
          Explore our collection of projects and view their details.
        </p>
      </div>

      <div className="project-grid">

        {projects.map((project) => (

          <div
            className="project-card"
            key={project.id}
          >

            <div className="project-icon">
              {project.name.charAt(0)}
            </div>

            <span className="category">
              {project.category}
            </span>

            <h2>{project.name}</h2>

            <p>{project.description}</p>

            <Link
              to={/projects/${project.id}}
              className="view-button"
            >
              View Details →
            </Link>

          </div>

        ))}

      </div>

    </div>
  );
}

export default ProjectList;
