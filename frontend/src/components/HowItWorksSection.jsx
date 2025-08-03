import { ArrowRight } from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Input Your Information",
    description:
      "Tell us about your education, interests, skills, and career goals through our comprehensive assessment.",
  },
  {
    number: "02",
    title: "Get AI Recommendations",
    description:
      "Our AI analyzes your profile and generates personalized career paths with detailed insights and requirements.",
  },
  {
    number: "03",
    title: "Follow Your Roadmap",
    description:
      "Access your customized career roadmap with learning resources, milestones, and progress tracking tools.",
  },
]

const HowItWorksSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get started with your career journey in just three simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-full w-full">
                  <ArrowRight className="w-6 h-6 text-gray-400 mx-auto" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorksSection
