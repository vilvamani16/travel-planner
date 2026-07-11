import {useState, useEffect} from "react"

import axios from "axios"

import {FaSearch} from "react-icons/fa"

import "./index.css"

const popularDestinations = [
  {
    id: 1,
    destination: "Paris",
    country: "France",
    countryCode: "FR"
  },
  {
    id: 2,
    destination: "Tokyo",
    country: "Japan",
    countryCode: "JP"
  },
  {
    id: 3,
    destination: "Dubai",
    country: "United Arab Emirates",
    countryCode: "AE"
  },
  {
    id: 4,
    destination: "Bali",
    country: "Indonesia",
    countryCode: "ID"
  }
];

const Dashboard = () => {
    const [tripsList, setTripsList] = useState([])
    const [currentPage, setCurrentPage] = useState(1);
    const [search, setSearch] = useState("")

    useEffect(() => {
        const getTripsList = async() => {
            try{
                const API_URL = import.meta.env.VITE_BACKEND_URL;
                const token = localStorage.getItem("token")
                const response = await axios.get(
                    `${API_URL}/trips/`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                )
                console.log(token)
                console.log(response)
                const data = response.data
                console.log(data)
                setTripsList(data)
            }catch(err){
                console.log(err)
            }
        }

        getTripsList()
    }, [])

    const filteredTrip = tripsList.filter((trip) => (
        trip.destination.toLowerCase().includes(search.toLowerCase())
    ))

    const user = JSON.parse(localStorage.getItem("user"));

    console.log(user)

    const cardsPerPage = 3;

    const startIndex = (currentPage - 1) * cardsPerPage;
    const endIndex = startIndex + cardsPerPage;

    const currentTrips = filteredTrip.slice(startIndex, endIndex);

    const totalPages = Math.ceil(filteredTrip.length / cardsPerPage);

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    return(
        <div className="dashboard-conatiner">
            <div className="header-dashboard">
                <div className="header-text">
                    <h1 className="header-title">Welcome, {user?.name}</h1>
                    <p className="header-description">Let's plan your next adventure</p>
                </div>
                <div className="search-card">
                    <FaSearch/>
                    <input type="search" placeholder="Trips, destination" className="input" value={search} onChange={(e) => setSearch(e.target.value)}/>
                </div>
            </div>
            <div className="your-trip-container">
                <h1 className="your-trip-title">Your Trips</h1>
                <ul className="your-trip-card">
                    {currentTrips.map((item) => {
                        
                        const totalBudget = Object.values(item.estimatedBudget || {}).reduce(
                            (sum, amount) => sum + amount,
                            0
                        );

                        return(
                        <li key={item.id} className="trip-item">
                            <img
                                src={`https://image.pollinations.ai/prompt/${encodeURIComponent(`Beautiful travel photograph of ${item.destination}, ultra realistic, 4k`)}`}
                                alt={item.destination}
                                className="destination-image"
                            />
                            <div className="country-name-card">
                                <p className="destination">{item.destination},</p>
                                <p className="country">{item.country}</p>
                                {item.countryCode && (
                                    <img
                                        src={`https://flagcdn.com/48x36/${item.countryCode.toLowerCase()}.png`}
                                        alt={item.country}
                                        className="flag-image"
                                    />
                                )}
                            </div>
                            <div className="date-card">
                                <p className="day">Days {item.durationDays}</p>
                                <p className="date">CreatedAt {formatDate(item.createdAt)}</p>
                            </div>
                            <div className="budget-card">
                                <p className="amount">{totalBudget.toLocaleString()}</p>
                                <p className="budget">Est. Budget</p>
                            </div>
                        </li>)
                    })}
                </ul>
                <div className="pagination-card">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(prev => prev - 1)}
                        className="page-btn"
                    >
                        Previous
                    </button>

                    <span className="page-number">
                        {currentPage} / {totalPages}
                    </span>

                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(prev => prev + 1)}
                        className="page-btn"
                    >
                        Next
                    </button>
                </div>
            </div>
            <div className="popular-destination">
                <h1 className="popular-title">Popular Destination</h1>
                <ul className="popular-destniation-card">
                    {popularDestinations.map((item) => (
                        <li key={item.id} className="popular-destination-item" style ={{
                            backgroundImage: `url(https://image.pollinations.ai/prompt/${encodeURIComponent(`Beautiful travel photograph of ${item.destination}, ultra realistic, 4k`)})`
                        }}>
                            <p className="destination">{item.destination},</p>
                            <p className="country">{item.country}</p>
                            {item.countryCode && (
                                    <img
                                        src={`https://flagcdn.com/48x36/${item.countryCode.toLowerCase()}.png`}
                                        alt={item.country}
                                        className="flag-image"
                                    />
                                )}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default Dashboard