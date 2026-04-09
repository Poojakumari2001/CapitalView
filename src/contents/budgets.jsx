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

const Budgets = () => {
  const { role } = useRole()
  const currentMonth = "2026-03"
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const currentMonthTx = data.transactions.filter((tx) =>
    tx.transactionDate.startsWith(currentMonth)
  )

  let savingsAmount = 0
  let needsAmount = 0
  let wantsAmount = 0

  currentMonthTx.forEach((tx) => {
    if (tx.transactionGroup === "savings") {
      savingsAmount += tx.amount
    } else if (tx.transactionGroup === "needs") {
      needsAmount += tx.amount
    } else if (tx.transactionGroup === "wants") {
      wantsAmount += tx.amount
    }
  })
  const categoryTotals = {}

  currentMonthTx.forEach((tx) => {
    if (tx.transactionGroup === "income") return

    const key = tx.categoryId

    if (!categoryTotals[key]) {
      categoryTotals[key] = 0
    }

    categoryTotals[key] += tx.amount
  })

  let highestExpense = 0

  Object.values(categoryTotals).forEach((amount) => {
    if (amount > highestExpense) {
      highestExpense = amount
    }
  })
  const list = [
    {
      title: "Monthly Savings",
      subTitle: "Savings for current month",
      amount: savingsAmount,
    },
    {
      title: "Monthly Needs",
      subTitle: "Essential expenses this month",
      amount: needsAmount,
    },
    {
      title: "Monthly Wants",
      subTitle: "Non-essential spending this month",
      amount: wantsAmount,
    },
    {
      title: "Highest Expense",
      subTitle: "Top spending  this month",
      amount: highestExpense,
    },
  ]
  const budgets = data.monthlyBudgets
  // const budgets = data.monthlyBudgets.filter((tx) =>
  //   tx.month.startsWith(currentMonth)
  // )
  const categoryMap = {}
  const [category, setCategory] = useState("")
  const [budget, setBudget] = useState(budgets)
  Object.values(data.categories).forEach((group) => {
    group.forEach((cat) => {
      categoryMap[cat.categoryId] = cat.name
    })
  })

  const handleDelete = (id, month) => {
    setBudget((prev) =>
      prev.map((tx) => {
        if (tx.month === month) {
          const updatedCategories = Object.fromEntries(
            Object.entries(tx.budgetsByCategory).filter(
              ([catId]) => catId !== id.toString()
            )
          )
          return { ...tx, budgetsByCategory: updatedCategories }
        }
        return tx
      })
    )
  }

  return (
    <div className="pb-4">
      <div className="mb-4 grid grid-cols-1 gap-2 xl:grid-cols-4">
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
              <p className="mt-2 text-end text-lg font-extrabold text-primary dark:text-[#16b252]">
                {"$"}
                {item.amount}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="rounded-2xl border shadow-sm">
        <div className="flex justify-between border-b p-4 sm:flex-row">
          <h2 className="text-lg font-semibold">Monthly Budgets</h2>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                className={`bg-primary ${role === "admin" ? "opacity-100" : "opacity-0"}`}
              >
                Create Budget
              </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-sm">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  const data = Object.fromEntries(new FormData(e.target))

                  const tdata = {
                    month: data.month,
                    budgetsByCategory: {
                      [data.category]: data.amount,
                    },
                    income: data.income,
                  }
                  setBudget((prev) => [tdata, ...prev])

                  setIsDialogOpen(false)
                  setCategory("")
                }}
              >
                <DialogHeader>
                  <DialogTitle className="mb-0.5">Add Budget</DialogTitle>
                  <DialogDescription className="mb-2">
                    Add your latest budget
                  </DialogDescription>
                </DialogHeader>
                <FieldGroup>
                  <Field>
                    <Label htmlFor="month">Month</Label>
                    <Input
                      id="month"
                      name="month"
                      type="month"
                      defaultValue={new Date().toISOString().slice(0, 7)}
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
                  <input type="hidden" name="income" value="6000" />
                </FieldGroup>

                <DialogFooter className="mt-4">
                  <DialogClose asChild>
                    <Button type="button" variant="outline">
                      Cancel
                    </Button>
                  </DialogClose>
                  <Button type="submit">Save Budget</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left">Month</th>
                <th className="px-4 py-3 text-left">Category</th>
                <th className="px-4 py-3 text-right">Budget</th>
                <th
                  className={`${role === "admin" ? "opacity-100" : "opacity-0"}`}
                >
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {budget
                .sort((a, b) => b.month.localeCompare(a.month))
                .map((monthData) =>
                  Object.entries(monthData.budgetsByCategory).map(
                    ([categoryId, amount]) => (
                      <tr
                        key={`${monthData.month}-${categoryId}`}
                        className="border-t hover:bg-muted/30"
                      >
                        <td className="px-4 py-3">
                          {new Date(monthData.month + "-01").toLocaleString(
                            "default",
                            {
                              month: "long",
                              year: "numeric",
                            }
                          )}
                        </td>

                        <td className="px-4 py-3 font-medium">
                          {categoryMap[Number(categoryId)]}
                        </td>
                        <td className="px-4 py-3 text-right">${amount}</td>
                        <td
                          className={`text-center capitalize ${role === "admin" ? "opacity-100" : "opacity-0"}`}
                        >
                          <Button
                            variant="outline"
                            onClick={() => {
                              handleDelete(categoryId, monthData.month)
                            }}
                          >
                            <Trash color="#ff2861" />
                          </Button>
                        </td>
                      </tr>
                    )
                  )
                )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Budgets
