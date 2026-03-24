import { useContext, createContext, ReactNode, useState } from "react"

export type Role = "attendee" | "exhibitor" | "admin"

interface RoleContextType {
  role: Role
  setRole: (role: Role) => void
}

export const RoleContext = createContext<RoleContextType | undefined>(undefined)

export const useRole = () => {
  const context = useContext(RoleContext)
  if (!context) {
    throw new Error("useRole must be used within RoleProvider")
  }
  return context
}

export const RoleProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<Role>("attendee")

  return <RoleContext.Provider value={{ role, setRole }}>{children}</RoleContext.Provider>
}
