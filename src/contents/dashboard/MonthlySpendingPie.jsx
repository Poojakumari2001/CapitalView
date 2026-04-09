import data from "../../data/data.json"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../../components/ui/card"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  Sector,
} from "recharts"
const COLORS = ["#33806a", "#004330", "#80b0a2", "#004d37", "#1a7058"]

const CurrentMonthSpendingPie = () => {
  const currentMonth = "2026-03"
  const categoryMap = {}
  Object.values(data.categories).forEach((arr) => {
    arr.forEach((cat) => {
      categoryMap[cat.categoryId] = cat.name
    })
  })
  const currentMonthExpenses = data.transactions.filter(
    (tx) =>
      tx.transactionDate.slice(0, 7) === currentMonth &&
      (tx.transactionGroup === "needs" || tx.transactionGroup === "wants") &&
      tx.status === "completed"
  )
  const spendingMap = currentMonthExpenses.reduce((acc, tx) => {
    const id = tx.categoryId
    const name = categoryMap[id] || `Category ${id}`

    if (!acc[id]) {
      acc[id] = {
        categoryId: id,
        name,
        value: 0,
      }
    }

    acc[id].value += Number(tx.amount)
    return acc
  }, {})
  const spendingData = Object.values(spendingMap).sort(
    (a, b) => b.value - a.value
  )

  const TOP = 5

  const top5Data =
    spendingData.length > TOP ? [...spendingData.slice(0, TOP)] : spendingData
  return (
    <Card className="mb-1 h-full rounded-2xl border shadow-lg">
      <CardHeader>
        <CardTitle>Top 5 Spending</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="h-90 w-full md:h-70">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={top5Data}
                innerRadius={65}
                outerRadius={105}
                startAngle={90}
                endAngle={-270}
                dataKey="value"
                nameKey="name"
                shape={({ index, outerRadius = 0, ...props }) =>
                  index === 0 ? (
                    <Sector {...props} outerRadius={outerRadius + 10} />
                  ) : (
                    <Sector {...props} outerRadius={outerRadius} />
                  )
                }
              >
                {top5Data.map((entry, index) => (
                  <Cell key={entry.categoryId} fill={COLORS[index]} />
                ))}
              </Pie>

              <Tooltip
                formatter={(value, name) => [`$${value}`, name]}
                contentStyle={{
                  borderRadius: "12px",
                  color: " var(foreground)",
                }}
              />

              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

export default CurrentMonthSpendingPie
