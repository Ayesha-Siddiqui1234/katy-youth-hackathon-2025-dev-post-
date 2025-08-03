import { Link } from "react-router-dom"
import Button from "./ui/CustomButton"

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Discover Your
              <span className="text-blue-600"> Perfect Career</span>
              <br />
              Path with AI
            </h1>
            <p className="text-xl text-gray-600 mt-6 leading-relaxed">
              Get personalized career recommendations, skill development pathways, and expert guidance powered by
              artificial intelligence.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link to="/career-input">
                <Button size="lg" className="w-full sm:w-auto">
                  Start Your Career Journey
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=500&q=80"
              alt="Students collaborating on career planning"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
