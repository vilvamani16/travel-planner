import {Route, Routes} from "react-router-dom"
import HomePage from "./components/HomePage"
import Dashboard from "./components/Dashboard"
import GenerateTrip from "./components/GenerateTrip"

const App = () => {
  return(
    <Routes>
      <Route path="/" element={<HomePage/>}>
        <Route index element={<Dashboard/>}/>
        <Route path="dashboard" element={<Dashboard/>}/>
        <Route path="generate-trip" element={<GenerateTrip/>}/>
      </Route>
    </Routes>
  )
}

export default App