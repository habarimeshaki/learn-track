import SkillCard from './components/SkillCard'
import './App.css'


const skills = [
  { id: 1, name: "JavaScript", hourStudied: 25, level: "Intermediate" },
  { id: 2, name: "React", hourStudied: 10, level: "Beginner" },
  { id: 3, name: "Node.js", hourStudied: 0, level: "Begginer" },
  { id: 4, name: "Git", hourStudied: 5, level: "Beginner" },
  { id: 5, name: "HTML", hourStudied: 55, level: "Intermediate" }
]
function App() {
return (
  <main>
    <h1>LearnTrack</h1>
    <div className="skill-grid">
      {
        skills.map(
          (skill) => (
            <SkillCard
            key = {skill.id}
            name = {skill.name}
            hoursStudied={skill.hourStudied}
            level={skill.level}
            />
          )
        )
      }
    </div>
  </main>
)
}

export default App
