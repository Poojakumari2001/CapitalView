import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import {
  Sun,
  MapPin,
  User,
  CreditCard,
  CircleAlert,
  TriangleAlert,
} from "lucide-react"
const Settings = () => {
  return (
    <div className="rounded-2xl p-4 shadow-sm">
      <Card className="rounded-2xl shadow-sm lg:w-[50%]">
        <CardHeader>
          <CardTitle>Settings</CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          <div>
            <h3 className="mb-2 text-sm font-semibold text-muted-foreground">
              General
            </h3>
            <div className="flex flex-col gap-2">
              <Button variant="ghost" className="justify-start">
                <User /> Account Information
              </Button>
              <Button variant="ghost" className="justify-start">
                <MapPin /> Your Addresses
              </Button>
              <Button variant="ghost" className="justify-start">
                <Sun /> Appearance
              </Button>
              <Button variant="ghost" className="justify-start">
                <CreditCard /> Payment Methods
              </Button>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="mb-2 text-sm font-semibold text-muted-foreground">
              Support
            </h3>
            <div className="flex flex-col gap-2">
              <Button variant="ghost" className="justify-start">
                <TriangleAlert />
                Report an Issue
              </Button>
              <Link to="/help-support">
                <Button variant="ghost" className="justify-start">
                  <CircleAlert /> Help
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Settings
