import { Link} from "react-router-dom";

function SkillCard({ id,name, hourStudied, level, onDelete }) {
    return (
        <div className="skill-card">
            <Link to={`/skills/${id}`}><h3>{name}</h3></Link>
            <p>Hours Studied: {hourStudied}</p>
            <span className="level">{hourStudied >= 50 ? "Mastered" : level}</span>
            <button className="delete-btn" onClick={onDelete}>Delete</button>
        </div>
    )
}

export default SkillCard