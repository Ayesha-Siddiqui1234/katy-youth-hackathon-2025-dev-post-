"use client"

import { useState } from "react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import ProgressCard from "../components/ui/ProgressCard"
import Button from "../components/ui/CustomButton"
import { Calendar, Trophy, Target, BookOpen } from "lucide-react"

const progressData = [
  {
    title: "Complete JavaScript Fundamentals",
    description: "Learn variables, functions, loops, and basic programming concepts",
    status: "completed",
    progress: 100,
    dueDate: "Completed on Jan 15, 2024",
  },
  {
    title: "Build First React Application",
    description: "Create a todo app using React hooks and components",
    status: "in-progress",
    progress: 75,
    dueDate: "Due: Feb 28, 2024",
  },
  {
    title: "Learn Node.js Backend Development",
    description: "Understand server-side programming and API development",
    status: "in-progress",
    progress: 30,
    dueDate: "Due: Mar 15, 2024",
  },
  {
    title: "Database Design and SQL",
    description: "Master database concepts and SQL queries",
    status: "pending",
    progress: 0,
    dueDate: "Starts: Mar 1, 2024",
  },
  {
    title: "Deploy Full-Stack Application",
    description: "Learn deployment strategies and cloud platforms",
    status: "pending",
    progress: 0,
    dueDate: "Starts: Apr 1, 2024",
  },
]

const achievements = [
  { title: "First Steps", description: "Completed your first course", icon: "🎯" },
  { title: "Code Warrior", description: "Built your first application", icon: "⚔️" },
  { title: "Problem Solver", description: "Solved 50 coding challenges", icon: "🧩" },
  { title: "Team Player", description: "Contributed to open source", icon: "🤝" },
]

const ProgressPage = () => {
  const [activeTab, setActiveTab] = useState("milestones")

  const completedTasks = progressData.filter((item) => item.status === "completed").length
  const totalTasks = progressData.length
  const overallProgress = Math.round((completedTasks / totalTasks) * 100)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Progress Dashboard</h1>
            <p className="text-xl text-gray-600">
              Track your career development journey and celebrate your achievements
            </p>
          </div>

          {/* Progress Overview */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Target className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{overallProgress}%</div>
                <div className="text-sm text-gray-600">Overall Progress</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Trophy className="w-8 h-8 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{completedTasks}</div>
                <div className="text-sm text-gray-600">Completed Tasks</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <BookOpen className="w-8 h-8 text-yellow-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">
                  {progressData.filter((item) => item.status === "in-progress").length}
                </div>
                <div className="text-sm text-gray-600">In Progress</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Calendar className="w-8 h-8 text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">6</div>
                <div className="text-sm text-gray-600">Months to Goal</div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="border-b border-gray-200">
              <nav className="flex">
                <button
                  onClick={() => setActiveTab("milestones")}
                  className={`px-6 py-4 text-sm font-medium ${
                    activeTab === "milestones"
                      ? "border-b-2 border-blue-600 text-blue-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Career Milestones
                </button>
                <button
                  onClick={() => setActiveTab("achievements")}
                  className={`px-6 py-4 text-sm font-medium ${
                    activeTab === "achievements"
                      ? "border-b-2 border-blue-600 text-blue-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Achievements
                </button>
                <button
                  onClick={() => setActiveTab("calendar")}
                  className={`px-6 py-4 text-sm font-medium ${
                    activeTab === "calendar"
                      ? "border-b-2 border-blue-600 text-blue-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Calendar
                </button>
              </nav>
            </div>

            <div className="p-8">
              {activeTab === "milestones" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">Your Learning Path</h2>
                    <Button variant="outline" size="sm">
                      Add Milestone
                    </Button>
                  </div>
                  {progressData.map((item, index) => (
                    <ProgressCard
                      key={index}
                      title={item.title}
                      description={item.description}
                      status={item.status}
                      progress={item.progress}
                      dueDate={item.dueDate}
                    />
                  ))}
                </div>
              )}

              {activeTab === "achievements" && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Your Achievements</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {achievements.map((achievement, index) => (
                      <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-3xl mr-4">{achievement.icon}</div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{achievement.title}</h3>
                          <p className="text-sm text-gray-600">{achievement.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "calendar" && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Upcoming Deadlines</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div>
                        <h3 className="font-medium text-gray-900">React Application Due</h3>
                        <p className="text-sm text-gray-600">Complete your first React project</p>
                      </div>
                      <div className="text-sm text-yellow-700 font-medium">Feb 28, 2024</div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div>
                        <h3 className="font-medium text-gray-900">Node.js Course Starts</h3>
                        <p className="text-sm text-gray-600">Begin backend development learning</p>
                      </div>
                      <div className="text-sm text-blue-700 font-medium">Mar 1, 2024</div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div>
                        <h3 className="font-medium text-gray-900">Portfolio Review</h3>
                        <p className="text-sm text-gray-600">Schedule portfolio review with mentor</p>
                      </div>
                      <div className="text-sm text-green-700 font-medium">Mar 15, 2024</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-lg p-8 text-white">
              <h2 className="text-2xl font-bold mb-4">Need Guidance?</h2>
              <p className="text-blue-100 mb-6">
                Chat with our AI assistant for personalized advice on your career journey
              </p>
              <Button variant="secondary" onClick={() => (window.location.href = "/chatbot")}>
                Get AI Guidance
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default ProgressPage
