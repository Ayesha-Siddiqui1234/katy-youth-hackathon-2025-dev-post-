import { cn } from "../../utils/cn"
import { CheckCircle, Circle, Clock } from "lucide-react"

const ProgressCard = ({ title, description, status, progress = 0, dueDate, className }) => {
  const getStatusIcon = () => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case "in-progress":
        return <Clock className="w-5 h-5 text-yellow-600" />
      default:
        return <Circle className="w-5 h-5 text-gray-400" />
    }
  }

  const getStatusColor = () => {
    switch (status) {
      case "completed":
        return "border-green-200 bg-green-50"
      case "in-progress":
        return "border-yellow-200 bg-yellow-50"
      default:
        return "border-gray-200 bg-gray-50"
    }
  }

  return (
    <div className={cn("p-4 rounded-lg border-2", getStatusColor(), className)}>
      <div className="flex items-start space-x-3">
        {getStatusIcon()}
        <div className="flex-1">
          <h3 className="font-medium text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600 mt-1">{description}</p>

          {status === "in-progress" && (
            <div className="mt-3">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Progress</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {dueDate && <p className="text-xs text-gray-500 mt-2">Due: {dueDate}</p>}
        </div>
      </div>
    </div>
  )
}

export default ProgressCard
