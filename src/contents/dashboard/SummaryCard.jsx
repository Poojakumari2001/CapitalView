import data from "../../data/data.json"
import {
  Card,
  CardContent,
  CardFooter,
  CardTitle,
  CardDescription,
} from "../../components/ui/card"
import { DollarSign, TrendingDown, TrendingUp } from "lucide-react"
import { HugeiconsIcon } from "@hugeicons/react"
import { PurseIcon } from "@hugeicons/core-free-icons"
const SummaryCards = () => {
  const now = new Date(2026, 2, 31)
  const currentMonth = now.getMonth()
  const currentYear = now.getFullYear()

  const totalBalance = data.accounts.reduce((sum, acc) => {
    return sum + acc.currentBalance
  }, 0)

  const currentMonthTransactions = data.transactions.filter((t) => {
    const date = new Date(t.transactionDate)
    return (
      date.getMonth() === currentMonth && date.getFullYear() === currentYear
    )
  })

  const totalIncome = currentMonthTransactions
    .filter((t) => t.transactionGroup === "income")
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpense = currentMonthTransactions
    .filter(
      (t) => t.transactionGroup === "needs" || t.transactionGroup === "wants"
    )
    .reduce((sum, t) => sum + t.amount, 0)

  const list = [
    {
      title: "Total Balance",
      subTitle: "Overall balance",
      amount: totalBalance,
      icon: TrendingUp,
    },
    {
      title: "Income",
      subTitle: "Earned this month",
      amount: totalIncome,
      icon: TrendingUp,
    },
    {
      title: "Expenses",
      subTitle: "Spend this month",
      amount: totalExpense,
      icon: TrendingDown,
    },
  ]
  return (
    <div className="grid gap-2 sm:grid-cols-1 md:grid-cols-3">
      {list?.map((item) => (
        <Card
          key={item.title}
          className={`flex flex-row p-2 ${
            item.title === "Total Balance"
              ? "bg-[#abd1ec] dark:bg-[#003153]"
              : item.title === "Income"
                ? "bg-[#cfeee0] dark:bg-[#0f7a38]"
                : "bg-[#f8cdd8] dark:bg-[#a61e45]"
          }`}
        >
          <CardContent className="flex-1 p-0">
            <CardTitle className="text-lg font-medium sm:text-xl">
              {item.title}
            </CardTitle>
            <CardDescription>{item.subTitle}</CardDescription>
            <p className="flex items-center text-lg font-extrabold">
              <DollarSign />
              {item.amount}
            </p>
          </CardContent>
          <CardFooter>
            <div
              className={`center h-8 w-8 rounded-full border p-1 ${
                item.title === "Total Balance"
                  ? "border-[#003153] text-[#003153] dark:border-[#abd1ec] dark:text-[#abd1ec]"
                  : item.title === "Income"
                    ? "border-[#0f7a38] text-[#0f7a38] dark:border-[#cfeee0] dark:text-[#cfeee0]"
                    : "border-[#a61e45] text-[#a61e45] dark:border-[#f8cdd8] dark:text-[#f8cdd8]"
              }`}
            >
              {item.title === "Total Balance" ? (
                <HugeiconsIcon icon={PurseIcon} />
              ) : (
                <item.icon />
              )}
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
export default SummaryCards
