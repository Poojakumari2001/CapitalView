import {
  Card,
  CardContent,
  CardFooter,
  CardTitle,
} from "../../components/ui/card"
import { Badge } from "../../components/ui/badge"
import data from "../../data/data.json"
import { Minus, Plus } from "lucide-react"
import { Link } from "react-router-dom"

const RecentTransactions = () => {
  const latest10 = data.transactions
    .sort((a, b) => new Date(b.transactionDate) - new Date(a.transactionDate))
    .slice(0, 5)
  const allCategories = Object.values(data.categories).flat()

  const getCategoryName = (categoryId) => {
    const category = allCategories.find((c) => c.categoryId === categoryId)
    return category ? category.name : "Unknown"
  }
  return (
    <div>
      <div className="flex flex-row items-center justify-between">
        <h1 className="mb-5 text-lg font-medium">Recent Transactions</h1>
        <Link
          className="mb-5 text-xs font-normal text-primary dark:text-[#3deebc]"
          to="/transactions"
        >
          Manage all
        </Link>
      </div>
      <div className="flex flex-col gap-2">
        {latest10.map((item) => (
          <Card
            key={item.transactionId}
            className="flex-row items-center justify-start gap-4 p-2"
          >
            <CardContent className="flex-1 p-0">
              <CardTitle className="text-sm font-medium">
                {getCategoryName(item.categoryId)}
              </CardTitle>
              <Badge
                variant="secondary"
                // className={
                // item.transactionGroup === "savings"
                //   ? "savings"
                //   : item.transactionGroup === "income"
                //     ? "income"
                //     : "expense"
                // }
              >
                {item.transactionGroup === "savings"
                  ? "Savings"
                  : item.transactionGroup === "income"
                    ? "Income"
                    : "Expense"}
              </Badge>
              <p className="mt-2 text-xs font-light">
                {new Date(item.transactionDate).toLocaleDateString()}
              </p>
            </CardContent>
            <CardFooter className="p-0">
              {/* <p className="flex items-center text-lg font-bold"></p> */}
              <p
                className={
                  item.transactionGroup === "income" ? "income" : "expense"
                }
                style={{
                  display: "flex",
                  alignItems: "center",
                  fontWeight: "bold",
                  fontSize: "text-lg",
                }}
              >
                {item.transactionGroup === "income" ? (
                  <span>
                    <Plus size={20} />
                  </span>
                ) : (
                  <span>
                    <Minus size={20} />
                  </span>
                )}
                ${item.amount}
              </p>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default RecentTransactions
