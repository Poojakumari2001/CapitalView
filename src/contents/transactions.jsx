import data from "../data/data.json"
import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
} from "../components/ui/card"
import { Button } from "../components/ui/button"
import { useRole } from "@/components/providers/role-provider"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { useState } from "react"
import { Trash } from "lucide-react"

const transactions = [...data.transactions].sort(
  (a, b) => new Date(b.transactionDate) - new Date(a.transactionDate)
)
const TransactionsTable = () => {
  const { role } = useRole()
  const [filterMonth, setFilterMonth] = useState("2026-03")
  const [sortBy, setSortBy] = useState("transactionDate")
  const [sortOrder, setSortOrder] = useState("desc")
  const [transaction, SetTransaction] = useState(transactions)
  const [category, setCategory] = useState("")
  const nextTransactionId =
    Math.max(...transaction.map((tx) => tx.transactionId)) + 1

  const latestTransaction = transaction?.[0]?.amount
  const sign = transaction?.[0]?.transactionGroup === "income" ? "+" : "-"

  const currentMonth = "2026-03"
  const currentMonthExpenses = data?.transactions.filter(
    (tx) => tx.transactionDate.slice(0, 7) === currentMonth
  )?.length

  const categoryMap = {}

  Object.values(data.categories).forEach((group) => {
    group.forEach((cat) => {
      categoryMap[cat.categoryId] = cat.name
    })
  })
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const list = [
    {
      title: "Latest Transaction",
      subTitle: "Most recent transaction",
      amount: "$" + latestTransaction,
      sign: sign,
    },
    {
      title: "Monthly Transactions",
      subTitle: "Number of transactions this month",
      amount: currentMonthExpenses,
      sign: "",
    },
  ]
  const handleDelete = (id) => {
    SetTransaction((prevTran) =>
      prevTran.filter((tx) => tx.transactionId !== id)
    )
  }
  const displayedTransactions = transaction
    .filter((tx) => !filterMonth || tx.transactionDate.startsWith(filterMonth))
    .sort((a, b) => {
      if (sortBy === "transactionDate") {
        return sortOrder === "asc"
          ? new Date(a.transactionDate) - new Date(b.transactionDate)
          : new Date(b.transactionDate) - new Date(a.transactionDate)
      } else if (sortBy === "amount") {
        return sortOrder === "asc" ? a.amount - b.amount : b.amount - a.amount
      } else if (sortBy === "categoryId") {
        return sortOrder === "asc"
          ? a.categoryId - b.categoryId
          : b.categoryId - a.categoryId
      }
      return 0
    })
  return (
    <div className="pb-4">
      <div className="mb-4 grid grid-cols-1 gap-2 md:grid-cols-3 xl:grid-cols-4">
        {list?.map((item) => (
          <Card
            key={item.title}
            className={`flex flex-row border p-4 shadow-lg`}
          >
            <CardContent className="flex-1 p-0">
              <CardTitle className="text-lg font-medium sm:text-xl">
                {item.title}
              </CardTitle>
              <CardDescription>{item.subTitle}</CardDescription>
              <p
                className={`mt-2 text-end text-lg font-extrabold ${
                  item.sign === "+"
                    ? "text-primary dark:text-[#16b252]"
                    : item.sign === "-"
                      ? "text-red-600 dark:text-red-400"
                      : ""
                }`}
              >
                {item.sign}
                {item.amount}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="rounded-2xl border shadow-sm">
        <div className="flex justify-between border-b p-4 sm:flex-row">
          <h2 className="text-lg font-semibold">Transactions</h2>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                className={`bg-primary ${role === "admin" ? "opacity-100" : "opacity-0"}`}
              >
                Create Transaction
              </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-sm">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  const data = Object.fromEntries(new FormData(e.target))
                  data.categoryId = category
                  data.status = "completed"

                  data.transactionId = nextTransactionId
                  const firstChar = category.toString()[0]
                  switch (firstChar) {
                    case "1":
                      data.transactionGroup = "income"
                      break
                    case "2":
                      data.transactionGroup = "needs"
                      break
                    case "3":
                      data.transactionGroup = "wants"
                      break
                    case "4":
                      data.transactionGroup = "savings"
                      break
                    default:
                      data.transactionGroup = "needs"
                  }

                  SetTransaction((prev) => [data, ...prev])

                  setIsDialogOpen(false)
                  setCategory("")
                }}
              >
                <DialogHeader>
                  <DialogTitle className="mb-0.5">Add Transaction</DialogTitle>
                  <DialogDescription className="mb-2">
                    Add the latest transaction
                  </DialogDescription>
                </DialogHeader>
                <FieldGroup>
                  <Field>
                    <Label htmlFor="transactionDate">Date</Label>
                    <Input
                      id="transactionDate"
                      name="transactionDate"
                      type="transactionDate"
                      defaultValue={new Date().toISOString().split("T")[0]}
                      required
                    />
                  </Field>

                  <Field>
                    <Label htmlFor="description">Description</Label>
                    <Input
                      id="description"
                      name="description"
                      placeholder="e.g. Grocery shopping"
                      required
                    />
                  </Field>

                  <Field>
                    <Label>Category</Label>

                    <Select
                      value={category}
                      onValueChange={(value) => setCategory(value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>

                      <SelectContent>
                        {Object.entries(categoryMap).map(([key, value]) => (
                          <SelectItem key={key} value={key}>
                            {value}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <input type="hidden" name="category" value={category} />
                  </Field>

                  <Field>
                    <Label htmlFor="amount">Amount ($)</Label>
                    <Input
                      id="amount"
                      name="amount"
                      type="number"
                      placeholder="$0.00"
                      required
                    />
                  </Field>

                  <input type="hidden" name="status" value="completed" />
                </FieldGroup>

                <DialogFooter className="mt-4">
                  <DialogClose asChild>
                    <Button type="button" variant="outline">
                      Cancel
                    </Button>
                  </DialogClose>
                  <Button type="submit">Save Transaction</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
        <div className="m-4 flex justify-end">
          <Field className="md:w-[50%] lg:w-[25%]">
            <Label>Month</Label>
            <Input
              type="month"
              value={filterMonth}
              onChange={(e) => setFilterMonth(e.target.value)}
            />
          </Field>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                <th
                  className="px-4 py-3 text-left"
                  onClick={() => {
                    if (sortBy === "transactionDate") {
                      setSortBy("transactionDate")
                      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                    } else {
                      setSortBy("transactionDate")
                      setSortOrder("desc")
                    }
                  }}
                >
                  Date{" "}
                  {sortBy === "transactionDate"
                    ? sortOrder === "asc"
                      ? "↑"
                      : "↓"
                    : ""}
                </th>
                <th className="px-4 py-3 text-left">Transaction</th>
                <th
                  className="px-4 py-3 text-left"
                  onClick={() => {
                    if (sortBy === "categoryId") {
                      setSortBy("categoryId")
                      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                    } else {
                      setSortBy("categoryId")
                      setSortOrder("desc")
                    }
                  }}
                >
                  Category
                  {sortBy === "categoryId"
                    ? sortOrder === "asc"
                      ? "↑"
                      : "↓"
                    : ""}
                </th>
                <th
                  className="px-4 py-3 text-right"
                  onClick={() => {
                    if (sortBy === "amount") {
                      setSortBy("amount")
                      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                    } else {
                      setSortBy("amount")
                      setSortOrder("desc")
                    }
                  }}
                >
                  Amount{" "}
                  {sortBy === "amount" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                </th>
                <th className="px-4 py-3 text-right">Status</th>
                <th
                  className={`${role === "admin" ? "opacity-100" : "opacity-0"}`}
                >
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {displayedTransactions?.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-4 py-3 text-center">
                    No transactions found
                  </td>
                </tr>
              )}
              {displayedTransactions?.map((tx) => {
                const isIncome = tx.transactionGroup === "income"

                return (
                  <tr
                    key={tx.transactionId}
                    className="border-t hover:bg-muted/30"
                  >
                    <td className="px-4 py-3">
                      {new Date(tx.transactionDate).toLocaleDateString()}
                    </td>

                    <td className="px-4 py-3 font-medium">{tx.description}</td>

                    <td className="px-4 py-3">{categoryMap[tx.categoryId]}</td>

                    <td
                      className={`px-4 py-3 text-right font-semibold ${
                        isIncome ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {isIncome ? "+" : "-"}${tx.amount}
                    </td>

                    <td className="px-4 py-3 text-right capitalize">
                      {tx.status}
                    </td>

                    <td
                      className={`text-center capitalize ${role === "admin" ? "opacity-100" : "opacity-0"}`}
                    >
                      <Button
                        variant="outline"
                        onClick={() => {
                          handleDelete(tx.transactionId)
                        }}
                      >
                        <Trash color="#ff2861" />
                      </Button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default TransactionsTable
