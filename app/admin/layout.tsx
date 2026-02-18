import { redirect } from "next/navigation"
import { auth } from "@/app/api/auth/[...nextauth]/route"
import AdminNav from "@/components/AdminNav"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session?.user || session.user.role !== "admin") {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <AdminNav />
        <main className="flex-1 p-4 lg:p-8 mt-16 lg:mt-0">
          {children}
        </main>
      </div>
    </div>
  )
}
