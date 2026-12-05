import AddSkillForm from "../components/AddSkillForm";
import SkillCard from "../components/SkillCard";

function Skills({ skills, onAdd, onDelete }) {
  return (
    <section>
      <h1>Skills</h1>
      <AddSkillForm onAdd={onAdd} />
      <div className="skill-grid">
        {skills.map((skill) => (
          <SkillCard
            key={skill.id}
            id={skill.id}
            name={skill.name}
            hoursStudied={skill.hoursStudied}
            level={skill.level}
            onDelete={() => onDelete(skill.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default Skills;