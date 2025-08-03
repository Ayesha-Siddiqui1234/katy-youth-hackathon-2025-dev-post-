import FeatureCard from "./ui/FeatureCard"
import { Brain, Target, TrendingUp, Users, BookOpen, MessageCircle } from "lucide-react"

const features = [
  {
    icon: <Brain size={24} />,
    title: "AI-Powered Recommendations",
    description:
      "Get personalized career suggestions based on your skills, interests, and goals using advanced AI algorithms.",
  },
  {
    icon: <Target size={24} />,
    title: "Personalized Roadmaps",
    description: "Receive detailed career pathways with step-by-step guidance tailored to your unique profile.",
  },
  {
    icon: <BookOpen size={24} />,
    title: "Skill Development",
    description: "Access curated learning resources and certification recommendations to build in-demand skills.",
  },
  {
    icon: <TrendingUp size={24} />,
    title: "Market Insights",
    description: "Stay informed with real-time job market trends, salary data, and industry growth projections.",
  },
  {
    icon: <MessageCircle size={24} />,
    title: "AI Career Assistant",
    description: "Chat with our intelligent assistant for instant answers to your career-related questions.",
  },
  {
    icon: <Users size={24} />,
    title: "Progress Tracking",
    description: "Monitor your career development journey with milestone tracking and achievement badges.",
  },
]

const FeaturesSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose CareerGuide?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our platform combines cutting-edge AI technology with comprehensive career insights to help you make
            informed decisions about your future.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} icon={feature.icon} title={feature.title} description={feature.description} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
