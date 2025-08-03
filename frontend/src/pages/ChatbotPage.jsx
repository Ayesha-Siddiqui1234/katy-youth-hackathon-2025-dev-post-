"use client"

import { useState } from "react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Button from "../components/ui/CustomButton"
import { Send, Bot, User, Lightbulb, BookOpen, Target, TrendingUp } from "lucide-react"

const quickQuestions = [
  "What skills should I learn for web development?",
  "How long does it take to become a data scientist?",
  "What are the highest paying tech careers?",
  "Should I get a computer science degree?",
  "How do I build a strong portfolio?",
  "What programming language should I learn first?",
]

const suggestedTopics = [
  {
    icon: <Target className="w-5 h-5" />,
    title: "Career Planning",
    description: "Get guidance on career paths and goals",
  },
  {
    icon: <BookOpen className="w-5 h-5" />,
    title: "Skill Development",
    description: "Learn about in-demand skills and courses",
  },
  {
    icon: <TrendingUp className="w-5 h-5" />,
    title: "Industry Trends",
    description: "Stay updated with market insights",
  },
  {
    icon: <Lightbulb className="w-5 h-5" />,
    title: "Interview Tips",
    description: "Prepare for job interviews and assessments",
  },
]

const ChatbotPage = () => {
  const [messages, setMessages] = useState([
    {
      id: "1",
      content:
        "Hello! I'm your AI Career Assistant. I'm here to help you with career guidance, skill recommendations, and answer any questions about your professional journey. How can I assist you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  const handleSendMessage = async (message) => {
    if (!message.trim()) return

    const userMessage = {
      id: Date.now().toString(),
      content: message,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const botResponse = {
        id: (Date.now() + 1).toString(),
        content: generateBotResponse(message),
        sender: "bot",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botResponse])
      setIsTyping(false)
    }, 1500)
  }

  const generateBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase()

    if (
      lowerMessage.includes("web development") ||
      lowerMessage.includes("frontend") ||
      lowerMessage.includes("backend")
    ) {
      return "Great choice! Web development is a high-demand field. For frontend, I recommend starting with HTML, CSS, and JavaScript, then learning React or Vue.js. For backend, consider Node.js, Python (Django/Flask), or Java. The average salary ranges from $60,000-$120,000 depending on experience and location. Would you like specific learning resources?"
    }

    if (
      lowerMessage.includes("data science") ||
      lowerMessage.includes("machine learning") ||
      lowerMessage.includes("ai")
    ) {
      return "Data Science is an exciting field with excellent growth prospects! Key skills include Python, SQL, statistics, machine learning, and data visualization tools like Tableau. Most data scientists have a background in mathematics, statistics, or computer science. The typical learning path takes 12-18 months. Average salaries range from $70,000-$140,000. Would you like me to suggest some specific courses?"
    }

    if (lowerMessage.includes("salary") || lowerMessage.includes("pay") || lowerMessage.includes("money")) {
      return "Tech salaries vary by role and location. Here are some averages: Software Developer ($60k-$120k), Data Scientist ($70k-$140k), UX Designer ($55k-$110k), DevOps Engineer ($75k-$130k), Product Manager ($80k-$150k). Factors affecting salary include experience, location, company size, and specific skills. Would you like more details about any specific role?"
    }

    if (lowerMessage.includes("portfolio") || lowerMessage.includes("project")) {
      return "A strong portfolio is crucial! Include 3-5 diverse projects that showcase different skills. For developers: a responsive website, a full-stack app, and an API project. For designers: case studies showing your design process. Make sure to include live demos, clean code on GitHub, and detailed descriptions of your problem-solving approach. Quality over quantity is key!"
    }

    if (lowerMessage.includes("programming language") || lowerMessage.includes("first language")) {
      return "For beginners, I recommend starting with Python or JavaScript. Python is great for data science, automation, and backend development - it's beginner-friendly with clean syntax. JavaScript is essential for web development and has a huge job market. Both have excellent learning resources and strong communities. What type of development interests you most?"
    }

    return "That's a great question! Based on current market trends, I'd recommend focusing on in-demand skills like cloud computing, AI/ML, cybersecurity, or full-stack development. The tech industry is constantly evolving, so continuous learning is key. Would you like me to elaborate on any specific area or help you create a personalized learning plan?"
  }

  const handleQuickQuestion = (question) => {
    handleSendMessage(question)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">AI Career Assistant</h1>
            <p className="text-xl text-gray-600">
              Get instant answers to your career questions and personalized guidance
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Questions</h3>
                <div className="space-y-2">
                  {quickQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickQuestion(question)}
                      className="w-full text-left p-3 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Topics</h3>
                <div className="space-y-3">
                  {suggestedTopics.map((topic, index) => (
                    <div
                      key={index}
                      className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
                    >
                      <div className="text-blue-600 mt-0.5">{topic.icon}</div>
                      <div>
                        <div className="font-medium text-gray-900 text-sm">{topic.title}</div>
                        <div className="text-xs text-gray-600">{topic.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Chat Area */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl shadow-lg h-[600px] flex flex-col">
                {/* Chat Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                      <Bot className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">AI Career Assistant</h3>
                      <p className="text-sm text-green-600">Online</p>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`flex items-start space-x-3 max-w-3xl ${message.sender === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${message.sender === "user" ? "bg-blue-600" : "bg-gray-200"}`}
                        >
                          {message.sender === "user" ? (
                            <User className="w-4 h-4 text-white" />
                          ) : (
                            <Bot className="w-4 h-4 text-gray-600" />
                          )}
                        </div>
                        <div
                          className={`p-4 rounded-2xl ${message.sender === "user" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-900"}`}
                        >
                          <p className="text-sm leading-relaxed">{message.content}</p>
                          <p
                            className={`text-xs mt-2 ${message.sender === "user" ? "text-blue-100" : "text-gray-500"}`}
                          >
                            {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="flex items-start space-x-3 max-w-3xl">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <Bot className="w-4 h-4 text-gray-600" />
                        </div>
                        <div className="bg-gray-100 p-4 rounded-2xl">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div
                              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0.1s" }}
                            ></div>
                            <div
                              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0.2s" }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input Area */}
                <div className="p-6 border-t border-gray-200">
                  <div className="flex space-x-4">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage(inputMessage)}
                      placeholder="Ask me anything about your career..."
                      className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <Button onClick={() => handleSendMessage(inputMessage)} disabled={!inputMessage.trim()}>
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default ChatbotPage
