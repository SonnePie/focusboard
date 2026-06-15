import Sidebar from '@/components/Sidebar/Sidebar'
import WeekCalendar from '@/components/WeekCalendar/WeekCalendar'

export default function Home() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <WeekCalendar />
    </div>
  )
}