import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const notifications = [
  {
    id: 1,
    title: "Expense Added",
    message: "$450 spent on Groceries.",
    type: "expense",
    time: "2 mins ago",
  },
  {
    id: 2,
    title: "Budget Alert",
    message: "75% of Dining Out budget used.",
    type: "warning",
    time: "10 mins ago",
  },
  {
    id: 3,
    title: "Daily Summary",
    message: "You spent $1,200 today.",
    type: "info",
    time: "1 hour ago",
  },
  {
    id: 4,
    title: "Low Balance",
    message: "Balance below $1,000.",
    type: "warning",
    time: "2 hours ago",
  },
  {
    id: 5,
    title: "Expense Added",
    message: "$300 spent on Fuel.",
    type: "expense",
    time: "3 hours ago",
  },
]

const getColor = (type) => {
  switch (type) {
    case "expense":
      return "text-red-500"
    case "warning":
      return "text-yellow-500"
    case "success":
      return "text-green-500"
    default:
      return "text-blue-500"
  }
}

const Notifications = () => {
  return (
    <div className="p-4">
      <Card className="rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              className="flex flex-col gap-1 rounded-lg border p-3 hover:bg-muted/50"
            >
              <div className="flex justify-between">
                <span className={`font-medium ${getColor(n.type)}`}>
                  {n.title}
                </span>
                <span className="text-xs text-muted-foreground">{n.time}</span>
              </div>

              <p className="text-sm text-muted-foreground">{n.message}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

export default Notifications
