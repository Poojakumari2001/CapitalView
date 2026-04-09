import { Button } from "@/components/ui/button"
import { useRole } from "@/components/providers/role-provider"
export function Role() {
  const { role, toggleRole } = useRole()

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={toggleRole}
      className="relative flex h-8 w-24 cursor-pointer rounded-full px-0"
    >
      <div
        className={`h-6 w-6 rounded-[50%] bg-white px-0 shadow-md transition-transform ${
          role === "admin" ? "translate-x-14" : "-translate-x-1.5"
        }`}
      />

      <span
        className={`px-2 text-xs font-semibold transition-opacity ${
          role === "admin" ? "opacity-0" : "opacity-100"
        }`}
      >
        User
      </span>
      <span
        className={`absolute left-2 px-2 text-xs font-semibold transition-opacity ${
          role === "admin" ? "opacity-100" : "opacity-0"
        }`}
      >
        Admin
      </span>
    </Button>
  )
}

export default Role
