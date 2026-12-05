import { Link, useParams } from "react-router-dom";

function SkillDetails({ skills }) {
  const { id } = useParams(); // reads the :id part of the URL
  // URL values are always strings, but our ids are numbers, so convert it
  const skill = skills.find((s) => s.id === Number(id));

  if (!skill) {
    return (
      <section>
        <h1>Skill not found</h1>
        <Link to="/skills">Back to skills</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>{skill.name}</h1>
      <p>Hours studied: {skill.hourStudied}</p>
      <p>Level: {skill.level}</p>
      <Link to="/skills">Back to skills</Link>
    </section>
  );
}

export default SkillDetails;