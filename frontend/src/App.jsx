import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import CareerInputPage from "./pages/CareerInputPage"
import CareerResultsPage from "./pages/CareerResultsPage"
import ProgressPage from "./pages/ProgressPage"
import ChatbotPage from "./pages/ChatbotPage"
import AboutPage from "./pages/AboutPage"
import ContactPage from "./pages/ContactPage"
import "./App.css"

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/career-input" element={<CareerInputPage />} />
          <Route path="/career-results" element={<CareerResultsPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/chatbot" element={<ChatbotPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
