import { useState } from "react";

function AddSkillForm({onAdd}){
    const [name, setName] = useState("");
    const [hours, setHours] = useState("");
    const [level, setLevel] = useState("Begginer");

    function handleSubmit(event){
        event.preventDefault();

        if(name.trim() === "") return;

        onAdd({
            name: name.trim(),
            hourStudied: Number(hours) || 0,
            level: level
        });
        setName("");
        setHours("");
        setLevel("Begginer");
    }

    return (
        <form className="add-form" onSubmit={handleSubmit}>
            <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Skill name" />
            <input type="number" min="0" value={hours} onChange={(e)=>setHours(e.target.value)} placeholder="Hours" />
            <select value={level} onChange={(e)=>setLevel(e.target.value)}>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
            </select>
            <button type="submit">Add skill</button>
        </form>
    );
}
export default AddSkillForm;