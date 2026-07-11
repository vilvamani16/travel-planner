import {Route, Routes} from "react-router-dom"
import HomePage from "./components/HomePage"
import Dashboard from "./components/Dashboard"
import GenerateTrip from "./components/GenerateTrip"
import LoginPage from "./components/LoginPage"
import RegisterPage from "./components/RegisterPage"
import ProtectedRoute from "./components/protectedRoute/protectedRoute"

const App = () => {
  return(
    <Routes>
      <Route path="/register" element={<RegisterPage/>}/>
      <Route path="/login" element={<LoginPage/>}/>
      <Route path="/" element={<ProtectedRoute>
        <HomePage/>
      </ProtectedRoute>}>
        <Route index element={<Dashboard/>}/>
        <Route path="dashboard" element={<Dashboard/>}/>
        <Route path="generate-trip" element={<GenerateTrip/>}/>
      </Route>
    </Routes>
  )
}

export default App