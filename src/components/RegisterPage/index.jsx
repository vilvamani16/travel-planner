import {useState} from "react"
import {Link, useNavigate} from "react-router-dom"

import axios from "axios"

import "./index.css"

const RegisterPage = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [successMsg, setSuccessMsg] = useState("")
    const [errMsg, setErrorMsg] = useState("")
    const navigate = useNavigate()

    const onSubmitRegister = async (e) => {
        e.preventDefault()

        try{
            const userDetails = {name, email, password}
            const API_URL = import.meta.env.VITE_BACKEND_URL
            const response = await axios.post(`${API_URL}/users/register`, userDetails)
            const data = response.data
            navigate("/login")
            alert("Register Successfully")
        }catch(error){
            if (error.response) {
                setErrorMsg(error.response?.data?.message);
            } else {
                alert("Server Error");
                console.log(error)
            }
        }
    }

    return(
        <div className="register-container">
            <div className="register-card">
                <h1 className="register-title">AI Travel Planner</h1>
            </div>
            <div className="register-form">
                <form onSubmit={onSubmitRegister}>
                    <div className="register-card-container">
                        <div className="register-text">
                            <h1 className="register-form-title">Create Account</h1>
                            <p className="register-form-description">Join AI travel Planner and explore the world</p>
                        </div>
                        <div className="register-input">
                            {/*icon*/}
                            <input type="text" placeholder="Username" className="register-input-box" value={name} onChange={(e) => setName(e.target.value)} />
                        </div>
                        <div className="register-input">
                            {/*icon*/}
                            <input type="email" placeholder="Email" className="register-input-box" value={email} onChange={(e) => setEmail(e.target.value)} />
                        </div>
                        <div className="register-input">
                            {/*icon*/}
                            <input type="password" placeholder="Password" className="register-input-box"  value={password} onChange={(e) => setPassword(e.target.value)} />
                        </div>
                        <div className="terms-card">
                            <input type="checkbox" id="terms" className="check-box" value="checked"/>
                            <label htmlFor="terms" className="label">
                                I agree to the <Link to="/termsOfService" className="linkitem">Terms of Service</Link> and <Link to="/privacyPolicy" className="linkitem">Privacy Policy</Link>
                            </label>
                        </div>
                        <div className="register-btn-card">
                            <button type="submit" className="register-btn">Create Account</button>
                        </div>
                        <div className="or-card">
                            <p className="or-text">Or</p>
                        </div>
                        <div className="google-login-card">
                            <button type="button" className="google-login-button">
                                <img src="/google-logo.png" alt="Google Logo" className="google-logo"/>
                                Continue with Google
                            </button>
                        </div>
                        <div className="signin-card">
                            <p className="signin-text">Already have an account? <Link to="/login" className="linkitem">Login</Link></p>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default RegisterPage