import * as React from "react"
import data from "../../data/data.json"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CardFooter } from "../../components/ui/card"

const chartConfig = {
  growth: {
    label: "Growth",
    color: "var(--chart-1)",
  },
}

const BalanceChart = () => {
  const [timeRange, setTimeRange] = React.useState("6m")

  const normalizeAmount = (tx) =>
    tx.transactionGroup === "income" ? tx.amount : -tx.amount

  const monthlyMap = {}

  data.transactions.forEach((tx) => {
    const month = tx.transactionDate.slice(0, 7)

    if (!monthlyMap[month]) monthlyMap[month] = 0
    monthlyMap[month] += normalizeAmount(tx)
  })

  let runningBalance = 0

  const balanceOverTime = Object.entries(monthlyMap)
    .sort(([a], [b]) => new Date(a + "-01") - new Date(b + "-01"))
    .map(([month, value]) => {
      runningBalance += value

      return {
        month,
        balance: runningBalance,
      }
    })

  const enriched = balanceOverTime.map((item, i, arr) => ({
    ...item,
    growth: i === 0 ? 0 : item.balance - arr[i - 1].balance,
  }))
  const now = new Date("2026-04-01")

  const filteredData = enriched.filter((item) => {
    const itemDate = new Date(item.month + "-01")

    let monthsToSubtract = 6
    if (timeRange === "3m") monthsToSubtract = 3
    if (timeRange === "6m") monthsToSubtract = 6
    if (timeRange === "12m") monthsToSubtract = 12

    const startDate = new Date(now)
    startDate.setMonth(startDate.getMonth() - (monthsToSubtract - 1))
    startDate.setDate(1)

    return itemDate >= startDate
  })
  return (
    <Card className="h-full pt-0">
      <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
        <div className="grid flex-1 gap-1">
          <CardTitle>Financial Growth</CardTitle>
          <CardDescription>Balance over time</CardDescription>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="hidden w-40 rounded-lg sm:ml-auto sm:flex">
            <SelectValue placeholder="Last 6 months" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="3m">Last 3 months</SelectItem>
            <SelectItem value="6m">Last 6 months</SelectItem>
            <SelectItem value="12m">Last 12 months</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-62.5 w-full"
        >
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-growth)"
                  stopOpacity={0.9}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-growth)"
                  stopOpacity={0.3}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              interval={0}
              padding={{ left: 20, right: 10 }}
              tickFormatter={(value) =>
                new Date(value + "-01").toLocaleDateString("en-US", {
                  month: "short",
                })
              }
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) =>
                    new Date(value + "-01").toLocaleDateString("en-US", {
                      month: "short",
                      year: "numeric",
                    })
                  }
                />
              }
            />
            <Area
              dataKey="growth"
              fill="url(#fillDesktop)"
              stroke="var(--color-growth)"
              stackId="a"
            />
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="text-sm text-muted-foreground">
        <span className="font-medium">
          Current Balance: ${" "}
          {filteredData[filteredData.length - 1].balance.toFixed(2)}
        </span>
      </CardFooter>
    </Card>
  )
}
export default BalanceChart
