"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface TimeSlot {
  id: string
  day: string
  startTime: string
  endTime: string
  subject: string
  grade: string
  color?: string
}

interface TimetableGridProps {
  timeSlots: TimeSlot[]
  editable?: boolean
  onSlotClick?: (slot: TimeSlot) => void
}

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
const TIME_SLOTS = [
  "08:00", "09:00", "10:00", "11:00", "12:00", 
  "13:00", "14:00", "15:00", "16:00", "17:00", 
  "18:00", "19:00", "20:00"
]

const COLORS = [
  "bg-blue-100 text-blue-900 border-blue-300",
  "bg-green-100 text-green-900 border-green-300",
  "bg-purple-100 text-purple-900 border-purple-300",
  "bg-orange-100 text-orange-900 border-orange-300",
  "bg-pink-100 text-pink-900 border-pink-300",
  "bg-indigo-100 text-indigo-900 border-indigo-300",
]

export default function TimetableGrid({ 
  timeSlots, 
  editable = false, 
  onSlotClick 
}: TimetableGridProps) {
  const getSlotForDayAndTime = (day: string, time: string) => {
    return timeSlots.find((slot) => {
      const slotHour = parseInt(slot.startTime.split(":")[0])
      const timeHour = parseInt(time.split(":")[0])
      return slot.day === day && slotHour === timeHour
    })
  }

  const getColorForSlot = (index: number) => {
    return COLORS[index % COLORS.length]
  }

  return (
    <div className="w-full overflow-x-auto rounded-lg border bg-card">
      <div className="min-w-[800px]">
        <div className="grid grid-cols-8 border-b bg-muted/50">
          <div className="p-3 font-semibold text-sm">Time</div>
          {DAYS.map((day) => (
            <div key={day} className="p-3 font-semibold text-sm text-center border-l">
              {day}
            </div>
          ))}
        </div>

        <div className="divide-y">
          {TIME_SLOTS.map((time) => (
            <div key={time} className="grid grid-cols-8 min-h-[80px]">
              <div className="p-3 text-sm text-muted-foreground font-medium border-r bg-muted/30">
                {time}
              </div>
              {DAYS.map((day, dayIndex) => {
                const slot = getSlotForDayAndTime(day, time)
                return (
                  <div
                    key={`${day}-${time}`}
                    className={cn(
                      "p-2 border-l relative group",
                      editable && "hover:bg-muted/50 cursor-pointer"
                    )}
                    onClick={() => slot && onSlotClick && onSlotClick(slot)}
                  >
                    {slot && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={cn(
                          "h-full rounded-md border-2 p-2 flex flex-col justify-between",
                          slot.color || getColorForSlot(timeSlots.indexOf(slot))
                        )}
                      >
                        <div>
                          <p className="font-semibold text-xs mb-1">
                            {slot.subject}
                          </p>
                          <p className="text-xs opacity-80">
                            {slot.grade.startsWith('Grade') ? slot.grade : `Grade ${slot.grade}`}
                          </p>
                        </div>
                        <p className="text-xs font-medium mt-1">
                          {slot.startTime} - {slot.endTime}
                        </p>
                      </motion.div>
                    )}
                    {!slot && editable && (
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-xs text-muted-foreground">+</span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
