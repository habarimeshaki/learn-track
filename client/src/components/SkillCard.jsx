function SkillCard({ name, hoursStudied, level }) {
    return (
        <div className="skill-card">
            <h3>{name}</h3>
            <p>Hours Studied: {hoursStudied}</p>
            <span className="level">{hoursStudied >= 50 ? "Mastered" : level}</span>
        </div>
    )
}

export default SkillCard