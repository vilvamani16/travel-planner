import {useState, useEffect} from "react"
import { useNavigate } from "react-router-dom";
import axios from "axios"
import { FaLock } from "react-icons/fa";
import "./index.css"

const interestOptions = [
    "Adventure",
    "Food",
    "Shopping",
    "Nature",
    "Culture",
    "Photography",
    "Beach",
    "History",
    "Nightlife",
    "Luxury",
    "Camping",
    "Road Trip"
];

const GenerateTrip = () => {

    const [destination, setDestination] = useState("")
    const [days, setDays] = useState("")
    const [country, setCountry] = useState("")
    const [countryCode, setCountryCode] = useState("")
    const [budget, setBudget] = useState("")
    const [interests, setInterests] = useState([]);

    const navigate = useNavigate()

    const handleInterestChange = (e) => {
        const { value, checked } = e.target;

        if (checked) {
            setInterests((prev) => [...prev, value]);
        } else {
            setInterests((prev) =>
                prev.filter((item) => item !== value)
            );
        }
    };

    const onSubmitTrips = async(e) => {
        e.preventDefault()

        try{
            const generateTrips = {
                destination,
                durationDays: days,
                country,
                countryCode,
                budgetTier: budget,
                interests
            };
            const API_URL = import.meta.env.VITE_BACKEND_URL
            const token = localStorage.getItem("token")
            const response = await axios.post(
                `${API_URL}/trips/generate`,
                generateTrips,
                {
                    headers: {
                            Authorization: `Bearer ${token}`
                        }
                }
            )
            const data = response.data
            console.log(data)
            navigate("/")

        }catch(err){
            console.log(err.response?.data || err.message);
        }
    }

    return(
        <div className="generate-trip-container">
            <div className="generate-tip-header">
                <h1 className="new-trip-title">Generate New Trip</h1>
                <p className="new-trip-description">Plan your perfect trip with AI in seconds</p>
            </div>
            <div className="generate-trip-card">
                <div className="generate-trip-group">
                    <form onSubmit={onSubmitTrips}>
                        <div className="generate-trip-form">
                            <div className="generate-text-card">
                                <img src="" alt="generate logo" className="generate-logo"/>
                                <div className="generate-text-content">
                                    <h1 className="generate-form-title">Trip Perferences</h1>
                                    <p className="generate-form-description">Tell us your preferences and we will create the perfect ilinerary</p>
                                </div>
                            </div>
                            <div className="generate-trip-input-card">
                                <label htmlFor="destination" className="label">Destination</label>
                                {/* icon */}
                                <input type="text" placeholder="Eg: Paris, France" id="destination" className="generate-input-box" value={destination} onChange={(e) => setDestination(e.target.value)} />
                            </div>
                            <div className="days-budget-card">
                                <div className="generate-trip-input-card">
                                    <label htmlFor="durationDay" className="label">Duration Days</label>
                                    {/* icon */}
                                    <input type="text" placeholder="Days" id="durationDay" className="generate-input-box" value={days} onChange={(e) => setDays(e.target.value)} />
                                </div>
                                <div className="generate-trip-input-card">
                                    <label htmlFor="budgetTeir" className="label">Budget Teir</label>
                                    {/* icon */}
                                    <select className="generate-input-box" id="budgetTeir" value={budget} onChange={(e)=> setBudget(e.target.value)}>
                                        <option disabled>Select</option>
                                        <option value="Low">Low</option>
                                        <option value="medium">Medium</option>
                                        <option value="high">High</option>
                                    </select>
                                </div>
                            </div>
                            <div className="country-code-card">
                                <div className="generate-trip-input-card">
                                    <label htmlFor="country" className="label">Country</label>
                                    {/* icon */}
                                    <input type="text" placeholder="Eg: India" id="country" className="generate-input-box" value={country} onChange={(e) => setCountry(e.target.value)} />
                                </div>
                                <div className="generate-trip-input-card">
                                    <label htmlFor="CountryCode" className="label">Country Code</label>
                                    {/* icon */}
                                    <input type="text" placeholder="Eg: IN" id="countryCode" className="generate-input-box" value={countryCode}  onChange={(e) => setCountryCode(e.target.value)} />
                                </div>
                            </div>
                            <div className="generate-trip-input-card">
                                <label className="label">Travel Interests</label>
                                <div className="interest-grid">
                                    {interestOptions.map((interest) => (
                                        <label className="interest-card" key={interest}>
                                            <input
                                                type="checkbox"
                                                value={interest}
                                                checked={interests.includes(interest)}
                                                onChange={handleInterestChange}
                                            />
                                            {interest}
                                        </label>
                                    ))}
                                </div>
                            </div>
                            <div className="generate-trip-btn">
                                <button type="submit" className="generate-btn">Generate Trips</button>
                            </div>
                            <div className="geneter-footer-card">
                                <FaLock/>
                                <p className="generate-footer-text">Secure and Private. Your data is safe with as</p>
                            </div>
                        </div>
                    </form>
                </div>
                <div className="generate-trip-details">
                    <div className="trip-details-card">
                        <div className="generate-trip-feature">
                            <div className="feature-card">
                                <img src="" alt="feature image" className="feature-image"/>
                                <h1 className="feature-title">AI Powered</h1>
                                <p className="feature-description">Smart ilinerary in seconds</p>
                            </div>
                        </div>
                    </div>
                    <div className="benefits-card">
                        <div className="denefits-text-card">
                            <p className="benefit-text">Day by Day itinerary</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default GenerateTrip