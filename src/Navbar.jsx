import React from "react";

function Navbar() {
    return (
        <nav className="nav-bar">
            <ul className="nav-list">
                <li className="nav-item dropdown">
                    Nisanth
                    <ul className="dropdown-content">
                        <li><a href="https://substack.com/@nishken92?">Substack</a></li>
                        <li><a href="https://linkedin.com/in/nishken92">LinkedIn</a></li>
                        <li><a href="https://github.com/nishken92">Github</a></li>
                    </ul>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar