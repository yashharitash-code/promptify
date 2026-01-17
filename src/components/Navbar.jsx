import { Link } from "react-router-dom";

export default function Navbar(){
    return (
        <nav className="nav">
            <div className="brand">promptify</div>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
        </nav>
    )
}