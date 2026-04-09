import data from "../../data/data.json"
import {
  Card,
  CardContent,
  CardFooter,
  CardTitle,
} from "../../components/ui/card"
import { Badge } from "../../components/ui/badge"
import { Minus, Plus } from "lucide-react"
import { Link } from "react-router-dom"
const Budgets = () => {
  const currentMonth = "2026-03"

  const monthlyBudget = data.monthlyBudgets.find(
    (b) => b.month === currentMonth
  )

  // Map category IDs to names
  const categoryMap = {}
  Object.values(data.categories).forEach((arr) => {
    arr.forEach((cat) => {
      categoryMap[cat.categoryId] = cat.name
    })
  })

  const currentMonthTransactions = data.transactions.filter(
    (tx) => tx.transactionDate.slice(0, 7) === currentMonth
  )

  const budgetData = Object.entries(monthlyBudget.budgetsByCategory)
    .map(([categoryId, budget]) => {
      const spent = currentMonthTransactions
        .filter((tx) => tx.categoryId === parseInt(categoryId))
        .reduce((sum, tx) => sum + tx.amount, 0)

      if (spent === 0) return null

      const percent = budget > 0 ? Math.round((spent / budget) * 100) : 0

      let status = "safe"
      if (percent >= 100) status = "danger"
      else if (percent >= 80) status = "warning"

      return {
        categoryId: parseInt(categoryId),
        category: categoryMap[categoryId],
        budget,
        spent,
        percent,
        status,
      }
    })
    .filter(Boolean)
    .sort((a, b) => a.percent - b.percent)

  return (
    <div className="mb-2">
      <div className="flex flex-row items-center justify-between">
        <h1 className="mb-5 text-lg font-medium">My Budget</h1>
        <Link
          className="mb-5 text-xs font-normal text-primary dark:text-[#3deebc]"
          to="/budgets"
        >
          Manage all
        </Link>
      </div>
      <div className="flex flex-col gap-2">
        {budgetData.map((item) => (
          <Card
            key={item.category}
            className="flex-row items-center justify-between gap-4 p-3"
          >
            <CardContent className="flex-1 p-0">
              <CardTitle className="text-sm font-medium">
                {item.category}
              </CardTitle>
              <p className="mt-1 text-xs text-muted-foreground">
                Spending: ${item.spent} / ${item.budget}
              </p>
              <div className="mt-2 h-2 w-full rounded bg-gray-200">
                <div
                  className={`h-2 rounded ${
                    item.status === "danger"
                      ? "bg-red-500"
                      : item.status === "warning"
                        ? "bg-yellow-500"
                        : "bg-green-500"
                  }`}
                  style={{ width: `${Math.min(item.percent, 100)}%` }}
                />
              </div>
            </CardContent>
            <CardFooter className="p-0">
              <Badge
                className={
                  item.status === "danger"
                    ? "bg-red-100 text-red-600"
                    : item.status === "warning"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-green-100 text-green-600"
                }
              >
                {item.percent}% Used
              </Badge>
            </CardFooter>
          </Card>
        ))}
      </div>{" "}
    </div>
  )
}
export default Budgets
