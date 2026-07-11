import {useState, useEffect} from "react"

import {Link, useNavigate} from "react-router-dom"

import axios from "axios"

import { MdEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa";

import "./index.css"

const LoginPage = () => {
    const [showPassword, setShowPassword] = useState(false)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [errorMsg, setErrorMsg] = useState("")
    const navigate = useNavigate();

    const onSubmitLogin = async (e) => {
        e.preventDefault()

        try{
            const userDetails = {
                email, password
            }

            console.log(email, password)

            const API_URL = import.meta.env.VITE_BACKEND_URL

            const response = await axios.post(
                `${API_URL}/users/login`,
                userDetails
            )

            const data = response.data
            console.log(data)
            localStorage.setItem("token", data.token)
            localStorage.setItem("user", JSON.stringify(data.user))
            navigate("/")
        }catch(error){
            if (error.response) {
                setErrorMsg(error.response?.data?.message);
            } else {
                alert("Server Error");
            }
        }
    }
    return(
        <div className="login-container">
            <div className="login-card">
                <p className="login-card-text">Plan Your Next</p>
                <h1 className="login-card-title">Adventure</h1>
                <p className="login-card-description">Discover new places, create unforgettable memories, and embark on a journey of a lifetime with our travel planning app.</p>
            </div>
            <div className="login-form">
                <form onSubmit={onSubmitLogin}>
                    <div className="form-group">
                        <img src="/website-logo.png" alt="login logo" className="login-logo"/>
                        <h1 className="login-title">AI Travel Planner</h1>
                        <p className="login-subtitle">Smart Trips, Unforgettable Experiences</p>
                        <div className="form-group">
                            <div className="input-card">
                                <MdEmail className="input-icon"/>
                                <input type="email" placeholder="Email" className="input-box" value={email} onChange={(e) => setEmail(e.target.value)}/>
                            </div>
                            <div className="input-card">
                                <FaLock className="input-icon"/>
                                <input type={showPassword ? "text" : "password"} placeholder="Password" className="input-box" value={password} onChange={(e) => setPassword(e.target.value)}/>
                            </div>
                        </div>
                        <div className="show-password-card">
                            <input type="checkbox" id="showPassword" className="show-password-checkbox" checked={showPassword} onChange={(e) => setShowPassword(e.target.checked)}/>
                            <label htmlFor="showPassword" className="show-password-label">Show Password</label>
                        </div>
                        {errorMsg && (<p className="error-msg">{errorMsg}</p>)}
                        <div className="form-group">
                            <button type="submit" className="login-button">Login</button>
                        </div>
                        <div className="or-card">
                            <span className="or-text">OR</span>
                        </div>
                        <div className="signup-card">
                            <p className="">Don't have an account? <Link to="/register" className="register-link">Sign Up</Link></p>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default LoginPage