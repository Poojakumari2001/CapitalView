import data from "../data/data.json"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import {
  BanknoteArrowDown,
  BanknoteArrowUp,
  Receipt,
  Wallet,
} from "lucide-react"

const AccountsCard = () => {
  const accounts = data.accounts

  const totalBalance = accounts.reduce(
    (sum, acc) => sum + acc.currentBalance,
    0
  )

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-medium">My Accounts</h1>
        <span className="text-sm font-bold text-muted-foreground">
          Total: ${totalBalance}
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {accounts.map((acc) => {
          const isNegative = acc.currentBalance < 0

          return (
            <Card key={acc.accountId} className="flex p-4">
              <div className="flex justify-between">
                <CardHeader className="p-0">
                  <CardTitle className="text-sm font-medium">
                    {acc.accountName}
                  </CardTitle>

                  <p className="text-xs text-muted-foreground capitalize">
                    {acc.accountType}
                  </p>
                </CardHeader>
                {acc.accountType === "checking" ? (
                  <Receipt />
                ) : acc.accountType === "savings" ? (
                  <BanknoteArrowUp />
                ) : acc.accountType === "cash" ? (
                  <Wallet />
                ) : (
                  <BanknoteArrowDown />
                )}
              </div>

              <CardContent className="p-0 text-right">
                <p
                  className={`text-lg font-semibold ${
                    isNegative ? "text-red-500" : "text-green-500"
                  }`}
                >
                  ${acc.currentBalance}
                </p>

                <p className="text-xs text-muted-foreground">
                  Opening: ${acc.openingBalance}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

export default AccountsCard
