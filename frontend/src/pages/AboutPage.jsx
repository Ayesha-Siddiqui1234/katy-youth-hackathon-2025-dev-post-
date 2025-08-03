import Header from "../components/Header"
import Footer from "../components/Footer"
import { Users, Target, Award, Zap } from "lucide-react"

const teamMembers = [
  {
    name: "Sarah Johnson",
    role: "CEO & Co-founder",
    image:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300&q=80",
    bio: "Former career counselor with 10+ years of experience helping students find their path.",
  },
  {
    name: "Michael Chen",
    role: "CTO & Co-founder",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300&q=80",
    bio: "AI researcher and software engineer passionate about educational technology.",
  },
  {
    name: "Emily Rodriguez",
    role: "Head of Product",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300&q=80",
    bio: "Product strategist focused on creating user-centered career guidance solutions.",
  },
  {
    name: "David Kim",
    role: "Lead Data Scientist",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300&q=80",
    bio: "Machine learning expert specializing in career prediction and recommendation systems.",
  },
]

const values = [
  {
    icon: <Target className="w-8 h-8" />,
    title: "Personalized Guidance",
    description:
      "Every student is unique. Our AI adapts to individual needs, interests, and goals to provide truly personalized career recommendations.",
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Cutting-Edge Technology",
    description:
      "We leverage the latest advances in artificial intelligence and machine learning to provide accurate, data-driven career insights.",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Accessibility for All",
    description:
      "Quality career guidance should be available to everyone, regardless of background or financial situation.",
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: "Continuous Improvement",
    description:
      "We constantly update our algorithms and content to reflect the latest industry trends and job market changes.",
  },
]

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About CareerGuide</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                We're on a mission to democratize career guidance by making personalized, AI-powered career counseling
                accessible to students worldwide.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Every year, millions of students struggle to make informed decisions about their careers. Traditional
                  career counseling is often expensive, limited, and not personalized to individual needs.
                </p>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  CareerGuide was founded to bridge this gap by combining artificial intelligence with comprehensive
                  career data to provide personalized, accessible, and actionable career guidance to students at any
                  stage of their educational journey.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  We believe that with the right guidance and tools, every student can discover their potential and
                  build a fulfilling career that aligns with their passions and strengths.
                </p>
              </div>
              <div>
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=500&q=80"
                  alt="Students collaborating on career planning"
                  className="rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                These core principles guide everything we do at CareerGuide
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-sm">
                  <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                    <div className="text-blue-600">{value.icon}</div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We're a diverse team of educators, technologists, and career experts passionate about helping students
                succeed
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <div key={index} className="text-center">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-48 h-48 rounded-full mx-auto mb-6 object-cover"
                  />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-4">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-blue-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Impact</h2>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                Since our launch, we've helped thousands of students discover their career paths
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">50K+</div>
                <div className="text-blue-100">Students Guided</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">95%</div>
                <div className="text-blue-100">Satisfaction Rate</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">200+</div>
                <div className="text-blue-100">Career Paths</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">24/7</div>
                <div className="text-blue-100">AI Support</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Ready to Start Your Journey?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Join thousands of students who have discovered their perfect career path with CareerGuide
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/career-input"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                Get Started Free
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default AboutPage
