
import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav>
            <h2>Contact Manager</h2>

            <NavLink to="/">Home</NavLink>
            {" | "}
            <NavLink to="/add-contact">Add Contact</NavLink>
        </nav>
    );
}

export default Navbar;
