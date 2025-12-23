import { categoryImages } from "../utils/categoryImages";

const CourseCard = ({ course }) => {
  const image =
    categoryImages[course.categorie] 

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">

        {/* Image by Category */}
        <img
          src={image}
          className="card-img-top"
          alt={course.categorie}
        />

        {/* Level badge */}
        <span className="position-absolute top-0 end-0 m-2 badge bg-primary">
          {course.niveau}
        </span>

        <div className="card-body">
          <span className="badge bg-secondary mb-2">
            {course.categorie}
          </span>

          <h5 className="card-title mt-2">{course.titre}</h5>

          <p className="text-muted mb-1">
            👨‍🏫 {course.instructeur}
          </p>

          <p className="card-text small text-muted">
            {course.description}
          </p>

          <ul className="list-unstyled small">
            <li>⏱ Durée : {course.duree}</li>
            <li>👥 Étudiants : {course.nombre_etudiants}</li>
            <li>
              🎓 Certification :{" "}
              {course.certification ? "Oui" : "Non"}
            </li>
          </ul>
        </div>

        <div className="card-footer bg-white border-0 d-flex justify-content-between">
          <strong className="text-success">
            {course.prix} €
          </strong>

          <button className="btn btn-outline-primary btn-sm">
            Voir le cours
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
