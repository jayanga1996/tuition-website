"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import {
  LayoutDashboard,
  Calendar,
  Image,
  FileText,
  Video,
  TrendingUp,
  Eye,
  Plus,
} from "lucide-react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Stats {
  banners: number
  timetable: number
  notes: number
  videos: number
  totalViews: number
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    banners: 0,
    timetable: 0,
    notes: 0,
    videos: 0,
    totalViews: 0,
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [banners, timetable, notes, videos] = await Promise.all([
        fetch("/api/banners").then((res) => res.json()),
        fetch("/api/timetable").then((res) => res.json()),
        fetch("/api/notes").then((res) => res.json()),
        fetch("/api/videos").then((res) => res.json()),
      ])

      const totalViews =
        notes.reduce((acc: number, note: any) => acc + (note.views || 0), 0) +
        videos.reduce((acc: number, video: any) => acc + (video.views || 0), 0)

      setStats({
        banners: banners.length,
        timetable: timetable.length,
        notes: notes.length,
        videos: videos.length,
        totalViews,
      })
    } catch (error) {
      console.error("Error fetching stats:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const statsCards = [
    {
      title: "Banners",
      value: stats.banners,
      icon: Image,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
      href: "/admin/banners",
    },
    {
      title: "Timetable Entries",
      value: stats.timetable,
      icon: Calendar,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
      href: "/admin/timetable",
    },
    {
      title: "Notes",
      value: stats.notes,
      icon: FileText,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
      href: "/admin/notes",
    },
    {
      title: "Videos",
      value: stats.videos,
      icon: Video,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
      href: "/admin/videos",
    },
    {
      title: "Total Views",
      value: stats.totalViews,
      icon: Eye,
      color: "text-pink-500",
      bgColor: "bg-pink-500/10",
    },
  ]

  const quickActions = [
    {
      title: "Add Banner",
      icon: Image,
      href: "/admin/banners",
      color: "bg-blue-500",
    },
    {
      title: "Add Timetable Entry",
      icon: Calendar,
      href: "/admin/timetable",
      color: "bg-green-500",
    },
    {
      title: "Upload Note",
      icon: FileText,
      href: "/admin/notes",
      color: "bg-purple-500",
    },
    {
      title: "Upload Video",
      icon: Video,
      href: "/admin/videos",
      color: "bg-orange-500",
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your admin dashboard
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={stat.href || "#"}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </CardTitle>
                    <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                      <Icon className={`h-4 w-4 ${stat.color}`} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {isLoading ? (
                        <div className="h-8 w-16 bg-muted animate-pulse rounded" />
                      ) : (
                        stat.value
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon
            return (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <Link href={action.href}>
                  <Card className="hover:shadow-lg transition-all hover:scale-105 cursor-pointer">
                    <CardContent className="flex flex-col items-center justify-center p-6">
                      <div
                        className={`p-4 rounded-full ${action.color} text-white mb-3`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="font-semibold text-center">
                        {action.title}
                      </h3>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
        <Card>
          <CardContent className="p-6">
            <div className="text-center text-muted-foreground py-8">
              <TrendingUp className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>Activity tracking coming soon</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
