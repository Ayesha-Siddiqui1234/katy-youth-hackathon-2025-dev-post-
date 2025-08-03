"use client"

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"
import CareerCard from "../components/ui/CareerCard"
import Button from "../components/ui/CustomButton"
import { Download, Share2 } from "lucide-react"

const mockCareerRecommendations = [
  {
    title: "Full Stack Developer",
    description: "Build end-to-end web applications using modern technologies like React, Node.js, and databases.",
    salaryRange: "$60,000 - $120,000",
    growthRate: "22% (Much faster than average)",
    timeToComplete: "6-12 months",
    skills: ["JavaScript", "React", "Node.js", "SQL", "Git", "AWS"],
  },
  {
    title: "Data Scientist",
    description:
      "Analyze complex data to help organizations make informed business decisions using statistical methods and machine learning.",
    salaryRange: "$70,000 - $140,000",
    growthRate: "35% (Much faster than average)",
    timeToComplete: "12-18 months",
    skills: ["Python", "Machine Learning", "Statistics", "SQL", "Tableau", "R"],
  },
  {
    title: "UX/UI Designer",
    description: "Create intuitive and visually appealing user interfaces for digital products and applications.",
    salaryRange: "$55,000 - $110,000",
    growthRate: "13% (Faster than average)",
    timeToComplete: "6-9 months",
    skills: ["Figma", "Adobe Creative Suite", "User Research", "Prototyping", "HTML/CSS", "Design Systems"],
  },
]

const marketTrends = [
  {
    title: "Tech Industry Growth",
    value: "+15%",
    description: "Year-over-year job growth in technology sector",
  },
  {
    title: "Remote Opportunities",
    value: "68%",
    description: "Of tech jobs offer remote work options",
  },
  {
    title: "Skill Demand",
    value: "+25%",
    description: "Increase in demand for full-stack developers",
  },
]

const CareerResultsPage = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState(null)

  useEffect(() => {
    const savedData = localStorage.getItem("careerFormData")
    if (savedData) {
      setFormData(JSON.parse(savedData))
    } else {
      navigate("/career-input")
    }
  }, [navigate])

  const handleDownload = () => {
    // Generate and download career roadmap PDF
    console.log("Downloading career roadmap...")
  }

  const handleShare = () => {
    // Share career results
    console.log("Sharing career results...")
  }

  if (!formData) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Personalized Career Recommendations</h1>
            <p className="text-xl text-gray-600 mb-8">
              Based on your profile, we've identified the best career paths for you
            </p>
            <div className="flex justify-center gap-4">
              <Button onClick={handleDownload} variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Download Roadmap
              </Button>
              <Button onClick={handleShare} variant="outline">
                <Share2 className="w-4 h-4 mr-2" />
                Share Results
              </Button>
            </div>
          </div>

          {/* Market Trends */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Market Insights</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {marketTrends.map((trend, index) => (
                <div key={index} className="text-center p-6 bg-blue-50 rounded-xl">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{trend.value}</div>
                  <div className="text-lg font-semibold text-gray-900 mb-1">{trend.title}</div>
                  <div className="text-sm text-gray-600">{trend.description}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Career Recommendations */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Recommended Career Paths</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mockCareerRecommendations.map((career, index) => (
                <CareerCard
                  key={index}
                  title={career.title}
                  description={career.description}
                  salaryRange={career.salaryRange}
                  growthRate={career.growthRate}
                  timeToComplete={career.timeToComplete}
                  skills={career.skills}
                  onViewDetails={() => console.log(`View details for ${career.title}`)}
                />
              ))}
            </div>
          </div>

          {/* Interactive Timeline */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Career Journey Timeline</h2>
            <div className="space-y-6">
              {[
                {
                  phase: "Phase 1: Foundation (Months 1-3)",
                  tasks: [
                    "Complete basic programming courses",
                    "Build first portfolio project",
                    "Learn version control (Git)",
                  ],
                },
                {
                  phase: "Phase 2: Specialization (Months 4-6)",
                  tasks: ["Master React framework", "Learn backend development", "Build full-stack application"],
                },
                {
                  phase: "Phase 3: Professional (Months 7-12)",
                  tasks: ["Contribute to open source", "Apply for internships", "Network with professionals"],
                },
              ].map((phase, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{phase.phase}</h3>
                    <ul className="space-y-1">
                      {phase.tasks.map((task, taskIndex) => (
                        <li key={taskIndex} className="text-gray-600 flex items-center">
                          <div className="w-2 h-2 bg-gray-400 rounded-full mr-3"></div>
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-lg p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-blue-100 mb-6">
              Track your progress, get personalized guidance, and connect with our AI career assistant
            </p>
            <div className="flex justify-center gap-4">
              <Button variant="secondary" onClick={() => navigate("/progress")}>
                Start Tracking Progress
              </Button>
              <Button
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-blue-600 bg-transparent"
                onClick={() => navigate("/chatbot")}
              >
                Chat with AI Assistant
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default CareerResultsPage
