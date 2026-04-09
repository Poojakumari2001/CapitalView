import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import data from "../data/data.json"

const Profile = () => {
  const { user, summary } = data

  return (
    <div className="space-y-6 p-4">
      <Card>
        <CardHeader>
          <CardTitle>My Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Monthly Income:</strong> ${user.monthlyIncome}
          </p>
          <p>
            <strong>Budget Rule:</strong>
          </p>
          <ul className="ml-4 list-disc text-sm text-muted-foreground">
            <li>Needs: {user.budgetRule.needs}%</li>
            <li>Wants: {user.budgetRule.wants}%</li>
            <li>Savings: {user.budgetRule.savings}%</li>
          </ul>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Financial Summary</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-2 md:grid-cols-3">
          <div>
            <p className="text-sm text-muted-foreground">Assets</p>
            <p className="font-semibold text-green-600">
              ${summary.totalAssets}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Debt</p>
            <p className="font-semibold text-red-500">${summary.totalDebt}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Net Balance</p>
            <p className="font-semibold">${summary.totalNetBalance}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Profile
