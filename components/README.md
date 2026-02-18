# UI Components Usage Guide

## shadcn/ui Components

### Button
```tsx
import { Button } from "@/components/ui/button"

// Default button
<Button>Click me</Button>

// Variants
<Button variant="destructive">Delete</Button>
<Button variant="outline">Cancel</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button size="icon"><Icon /></Button>
```

### Card
```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card content goes here</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

### Input & Label
```tsx
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

<div>
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" placeholder="Enter your email" />
</div>
```

### Textarea
```tsx
import { Textarea } from "@/components/ui/textarea"

<Textarea placeholder="Enter your message" />
```

### Dialog
```tsx
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
      <DialogDescription>Dialog description</DialogDescription>
    </DialogHeader>
    <div>Dialog content</div>
    <DialogFooter>
      <Button>Save</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### Select
```tsx
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"

<Select>
  <SelectTrigger>
    <SelectValue placeholder="Select an option" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
  </SelectContent>
</Select>
```

## Custom Components

### BannerCarousel
```tsx
import BannerCarousel from "@/components/BannerCarousel"

const banners = [
  {
    id: "1",
    imageUrl: "/banner1.jpg",
    title: "Welcome to Our Tuition",
    description: "Quality education for your success",
    order: 1
  },
  // ... more banners
]

<BannerCarousel banners={banners} autoSlideInterval={5000} />
```

### TimetableGrid
```tsx
import TimetableGrid from "@/components/TimetableGrid"

const timeSlots = [
  {
    id: "1",
    day: "Monday",
    startTime: "10:00",
    endTime: "11:00",
    subject: "Mathematics",
    grade: "10",
    color: "bg-blue-100 text-blue-900 border-blue-300"
  },
  // ... more slots
]

<TimetableGrid 
  timeSlots={timeSlots} 
  editable={true}
  onSlotClick={(slot) => console.log(slot)}
/>
```

### NoteCard
```tsx
import NoteCard from "@/components/NoteCard"

const note = {
  id: "1",
  title: "Chapter 1: Introduction",
  subject: "Physics",
  grade: "11",
  fileUrl: "/notes/physics-ch1.pdf",
  fileSize: "2.5 MB",
  createdAt: new Date(),
  description: "Introduction to mechanics"
}

<NoteCard 
  note={note}
  onDownload={(note) => console.log("Download", note)}
  onPreview={(note) => console.log("Preview", note)}
/>
```

### VideoCard
```tsx
import VideoCard from "@/components/VideoCard"

const video = {
  id: "1",
  title: "Quadratic Equations",
  subject: "Mathematics",
  grade: "10",
  videoUrl: "https://youtube.com/watch?v=...",
  thumbnailUrl: "/thumbnails/video1.jpg",
  duration: "15:30",
  createdAt: new Date(),
  description: "Learn how to solve quadratic equations"
}

<VideoCard 
  video={video}
  onPlay={(video) => console.log("Play", video)}
/>
```

### FileUpload
```tsx
import FileUpload from "@/components/FileUpload"

<FileUpload
  onUpload={async (files) => {
    // Handle file upload
    console.log("Uploading files:", files)
  }}
  accept="image/*,application/pdf"
  maxSize={10 * 1024 * 1024} // 10MB
  maxFiles={5}
/>
```

### AdminNav
```tsx
import AdminNav from "@/components/AdminNav"

<AdminNav onLogout={() => console.log("Logout")} />
```

## Component Features

### All components include:
- ✅ TypeScript type definitions
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Accessibility attributes (ARIA labels, roles, keyboard navigation)
- ✅ Dark mode support via CSS variables
- ✅ Framer Motion animations (where appropriate)
- ✅ Proper error handling

### Styling
All components use Tailwind CSS with the `cn()` utility from `@/lib/utils` for conditional class merging.

### Accessibility
- All interactive elements have proper ARIA labels
- Keyboard navigation is fully supported
- Focus states are clearly visible
- Screen reader friendly

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly on mobile devices
