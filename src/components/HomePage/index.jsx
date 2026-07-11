import {Link, Outlet, useNavigate} from "react-router-dom"

import {
FaHome,
  FaMapMarkedAlt,
  FaSuitcase,
  FaUserCircle,
  FaCog,
  FaSignOutAlt,
   FaBars,
} from "react-icons/fa";

import "./index.css"

const HomePage = () => {
    const navigate = useNavigate()
    const onClickLogout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        navigate("/login")
    }
    return(
        <div className="homepage-container">
            <div className="sidebar-container">
                <div className="logo-card">
                    <div>
                        <h1 className="website-title">AI Travel Planner</h1>
                        <p className="website-description">Plan smarter. Travel better</p>
                    </div>
                    <FaBars size={20} color="black" className="bars"/>
                </div>
                <div className="sidebar-content-card">
                    <div className="sidebar-card">
                        <div className="sidebar-content">
                            <Link to="/dashboard" className="link-item">
                                <FaHome/>
                                <span>Dashboard</span>
                            </Link>
                        </div>
                        <div className="sidebar-content">
                            <Link to="/generate-trip" className="link-item">
                                <FaMapMarkedAlt/>
                                <span>Generate Trip</span>
                            </Link>
                        </div>
                        <div className="sidebar-content">
                            <Link to="/my-trip" className="link-item">
                                <FaSuitcase/>
                                <span>My Trip</span>
                            </Link>
                        </div>
                        <div className="sidebar-content">
                            <Link to="/profile" className="link-item">
                                <FaUserCircle/>
                                <span>Profile</span>
                            </Link>
                        </div>
                        <div className="sidebar-content">
                            <Link to="/settings" className="link-item">
                                <FaCog/>
                                <span>Settings</span>
                            </Link>
                        </div>
                        <div className="sidebar-content">
                            <button type="submit" onClick={onClickLogout}>
                                <FaSignOutAlt/>
                                Logout
                            </button>
                        </div>
                    </div>
                    <div className="chatbox-card">
                        <h1>Hello Sir</h1>
                    </div>
                </div>
            </div>
            <Outlet/>
        </div>
    )
}

export default HomePage