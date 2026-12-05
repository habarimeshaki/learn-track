import {useState} from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar"
import Dashboard from "./pages/Dashboard";
import Skills from "./pages/Skills" 
import SkillDetails from "./pages/SkillDetails";

import './App.css'


const initialSkills = [
  { id: 1, name: "JavaScript", hourStudied: 25, level: "Intermediate" },
  { id: 2, name: "React", hourStudied: 10, level: "Beginner" },
  { id: 3, name: "Node.js", hourStudied: 0, level: "Beginner" },
  { id: 4, name: "Git", hourStudied: 5, level: "Beginner" },
  { id: 5, name: "HTML", hourStudied: 55, level: "Intermediate" }
];
function App() {
const [skills, setSkills] = useState(initialSkills);

function addSkill(newSkill){
  
  setSkills((prev) => [...prev, { id: Date.now(), ...newSkill}]);
}
function deleteSkill(id){
  setSkills((prev)=> prev.filter((skill)=>skill.id != id));
}

// const totalHours = skills.reduce((sum, skill)=> sum + skill.hourStudied, 0);

return (
  <>
  <Navbar />
  <main>
    <Routes>
      <Route path="/" element={<Dashboard skills={skills} />} />
      <Route path="/skills" element={
       <Skills skills={skills} onAdd={addSkill} onDelete={deleteSkill} />
      }/>
      <Route path="/skills/:id" element={<SkillDetails skills={skills} />} />
      <Route path="*" element={<p> Page Not Found!</p>} />
    </Routes>
    {/* <h1>LearnTrack</h1>
    <p className="summary">
      {skills.length} skills &bull; {totalHours} total hours
    </p>

    <AddSkillForm onAdd={addSkill} /> 
    
    <div className="skill-grid">
      {
        skills.map(
          (skill) => (
            <SkillCard
            key = {skill.id}
            name = {skill.name}
            hoursStudied={skill.hourStudied}
            level={skill.level}
            onDelete={() => deleteSkill(skill.id)}
            />
          )
        )
      }
    </div> */}
  </main>
  </>
)
}

export default App
