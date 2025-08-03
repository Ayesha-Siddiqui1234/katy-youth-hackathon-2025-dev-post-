"use client"
import { cn } from "../../utils/cn"
import Button from "./CustomButton"
import { TrendingUp, DollarSign, Clock } from "lucide-react"

const CareerCard = ({
  title,
  description,
  salaryRange,
  growthRate,
  timeToComplete,
  skills,
  className,
  onViewDetails,
}) => {
  return (
    <div
      className={cn(
        "bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow",
        className,
      )}
    >
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>

      <div className="space-y-3 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <DollarSign className="w-4 h-4 mr-2 text-green-600" />
          <span>Salary: {salaryRange}</span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <TrendingUp className="w-4 h-4 mr-2 text-blue-600" />
          <span>Growth: {growthRate}</span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Clock className="w-4 h-4 mr-2 text-orange-600" />
          <span>Time: {timeToComplete}</span>
        </div>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Key Skills:</h4>
        <div className="flex flex-wrap gap-2">
          {skills.slice(0, 3).map((skill, index) => (
            <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
              {skill}
            </span>
          ))}
          {skills.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">+{skills.length - 3} more</span>
          )}
        </div>
      </div>

      <Button onClick={onViewDetails} className="w-full">
        View Details
      </Button>
    </div>
  )
}

export default CareerCard
