"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Button from "../components/ui/CustomButton"
import { GraduationCap, Heart, Code, Target } from "lucide-react"

const educationLevels = [
  "Matric/O-Levels",
  "Intermediate/A-Levels",
  "Bachelor's Degree",
  "Master's Degree",
  "PhD/Doctorate",
]

const interests = [
  "Technology & Programming",
  "Healthcare & Medicine",
  "Business & Finance",
  "Creative Arts & Design",
  "Engineering",
  "Education & Teaching",
  "Law & Legal Studies",
  "Marketing & Communications",
  "Science & Research",
  "Social Work & Psychology",
]

const skills = [
  "Web Development",
  "Data Analysis",
  "Graphic Design",
  "Project Management",
  "Digital Marketing",
  "Machine Learning",
  "Public Speaking",
  "Financial Analysis",
  "Content Writing",
  "Mobile App Development",
]

const CareerInputPage = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    educationLevel: "",
    selectedInterests: [],
    selectedSkills: [],
    careerGoals: "",
  })

  const handleInterestToggle = (interest) => {
    setFormData((prev) => ({
      ...prev,
      selectedInterests: prev.selectedInterests.includes(interest)
        ? prev.selectedInterests.filter((i) => i !== interest)
        : [...prev.selectedInterests, interest],
    }))
  }

  const handleSkillToggle = (skill) => {
    setFormData((prev) => ({
      ...prev,
      selectedSkills: prev.selectedSkills.includes(skill)
        ? prev.selectedSkills.filter((s) => s !== skill)
        : [...prev.selectedSkills, skill],
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Store form data and navigate to results
    localStorage.setItem("careerFormData", JSON.stringify(formData))
    navigate("/career-results")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Tell Us About Yourself</h1>
            <p className="text-xl text-gray-600">
              Help us understand your background and aspirations to provide personalized career recommendations
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Education Level */}
              <div>
                <div className="flex items-center mb-4">
                  <GraduationCap className="w-6 h-6 text-blue-600 mr-2" />
                  <h2 className="text-xl font-semibold text-gray-900">Education Level</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {educationLevels.map((level) => (
                    <label
                      key={level}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                        formData.educationLevel === level
                          ? "border-blue-600 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="educationLevel"
                        value={level}
                        checked={formData.educationLevel === level}
                        onChange={(e) => setFormData({ ...formData, educationLevel: e.target.value })}
                        className="sr-only"
                      />
                      <span className="text-sm font-medium">{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Interests */}
              <div>
                <div className="flex items-center mb-4">
                  <Heart className="w-6 h-6 text-blue-600 mr-2" />
                  <h2 className="text-xl font-semibold text-gray-900">Interests</h2>
                  <span className="ml-2 text-sm text-gray-500">(Select multiple)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {interests.map((interest) => (
                    <label
                      key={interest}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                        formData.selectedInterests.includes(interest)
                          ? "border-blue-600 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.selectedInterests.includes(interest)}
                        onChange={() => handleInterestToggle(interest)}
                        className="sr-only"
                      />
                      <span className="text-sm font-medium">{interest}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div>
                <div className="flex items-center mb-4">
                  <Code className="w-6 h-6 text-blue-600 mr-2" />
                  <h2 className="text-xl font-semibold text-gray-900">Preferred Skills</h2>
                  <span className="ml-2 text-sm text-gray-500">(Select multiple)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {skills.map((skill) => (
                    <label
                      key={skill}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                        formData.selectedSkills.includes(skill)
                          ? "border-blue-600 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.selectedSkills.includes(skill)}
                        onChange={() => handleSkillToggle(skill)}
                        className="sr-only"
                      />
                      <span className="text-sm font-medium">{skill}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Career Goals */}
              <div>
                <div className="flex items-center mb-4">
                  <Target className="w-6 h-6 text-blue-600 mr-2" />
                  <h2 className="text-xl font-semibold text-gray-900">Career Goals</h2>
                </div>
                <textarea
                  placeholder="What do you want to achieve in the next 5 years? Describe your career aspirations..."
                  value={formData.careerGoals}
                  onChange={(e) => setFormData({ ...formData, careerGoals: e.target.value })}
                  className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  required
                />
              </div>

              <div className="flex justify-center pt-6">
                <Button type="submit" size="lg" className="px-12">
                  Generate Career Path
                </Button>
              </div>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default CareerInputPage
