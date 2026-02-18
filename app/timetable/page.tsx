"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ChevronLeft, Calendar, Loader2, AlertCircle } from "lucide-react"
import TimetableGrid from "@/components/TimetableGrid"
import { Button } from "@/components/ui/button"

interface TimeSlot {
  id: string
  day: string
  time: string
  subject: string
  grade: string
  venue?: string | null
  createdAt: Date
  updatedAt: Date
}

interface TimetableData extends TimeSlot {
  startTime: string
  endTime: string
}

export default function TimetablePage() {
  const [timeSlots, setTimeSlots] = useState<TimetableData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTimetable = async () => {
      try {
        const response = await fetch("/api/timetable")
        if (!response.ok) throw new Error("Failed to fetch timetable")
        const data = await response.json()
        
        const formattedData = data.map((slot: TimeSlot) => {
          const [startTime, endTime] = slot.time.split('-').map(t => t.trim())
          return {
            ...slot,
            startTime: startTime || slot.time,
            endTime: endTime || slot.time,
          }
        })
        
        setTimeSlots(formattedData)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load timetable")
      } finally {
        setLoading(false)
      }
    }

    fetchTimetable()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <Calendar className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">Tuition Center</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/notes" className="text-sm font-medium hover:text-primary transition-colors">
                Notes
              </Link>
              <Link href="/videos" className="text-sm font-medium hover:text-primary transition-colors">
                Videos
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Breadcrumbs */}
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium">Timetable</span>
        </nav>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="mb-8">
            <Link href="/">
              <Button variant="ghost" size="sm" className="mb-4">
                <ChevronLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <h1 className="text-4xl font-bold mb-2">Class Timetable</h1>
            <p className="text-lg text-muted-foreground">
              View all scheduled classes for the week
            </p>
          </div>

          {/* Timetable Content */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
                <p className="text-muted-foreground">Loading timetable...</p>
              </div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
                <p className="text-lg font-medium mb-2">Failed to Load Timetable</p>
                <p className="text-muted-foreground mb-4">{error}</p>
                <Button onClick={() => window.location.reload()}>
                  Try Again
                </Button>
              </div>
            </div>
          ) : timeSlots.length === 0 ? (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg font-medium mb-2">No Classes Scheduled</p>
                <p className="text-muted-foreground">
                  Check back later for updated class schedules
                </p>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <TimetableGrid timeSlots={timeSlots} />
            </motion.div>
          )}

          {/* Info Section */}
          {!loading && !error && timeSlots.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 p-6 bg-muted/50 rounded-lg"
            >
              <h3 className="font-semibold mb-2">Important Notes:</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Classes are subject to change. Please check regularly for updates.</li>
                <li>• Arrive 10 minutes early to prepare for class.</li>
                <li>• Bring all required materials and completed homework.</li>
                <li>• Contact the center if you need to reschedule a class.</li>
              </ul>
            </motion.div>
          )}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/50 mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2024 Tuition Center. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
