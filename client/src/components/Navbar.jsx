import { NavLink } from "react-router-dom";

function Navbar(){
    return (
        <nav className="navbar">
            <span className="brand">LearnTrack</span>
            <NavLink to="/">Dashboard</NavLink>
            <NavLink to="/skills">Skills</NavLink>
        </nav>
    )
}
export default Navbar