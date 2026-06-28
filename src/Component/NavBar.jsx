import { Link } from 'react-router-dom'
import '../css/Navbar.css'

function NavBar() {
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">🎬 MovieTracker</Link>
            </div>
            <div className="navbar-links">
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/library" className="nav-link">My Library</Link>
            </div>
        </nav>
    )
}

export default NavBar