// Props type
type DashboardCardProps = {
  title: string
  value: string
}

// Dashboard summary card
function DashboardCard({
  title,
  value
}: DashboardCardProps) {

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">

      {/* Card Title */}
      <h3 className="text-gray-500 text-sm">
        {title}
      </h3>

      {/* Card Value */}
      <p className="text-3xl font-bold text-gray-800 mt-3">
        {value}
      </p>

    </div>
  )
}

export default DashboardCard