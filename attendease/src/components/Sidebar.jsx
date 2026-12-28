import {
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  ClipboardCheck,
  History,
  Calculator,
  UserRound,
  Settings,
  GraduationCap
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "My Timetable", icon: CalendarDays },
  { name: "My Subjects", icon: BookOpen },
  { name: "Attendance", icon: ClipboardCheck },
  { name: "Attendance History", icon: History },
  { name: "Bunk Calculator", icon: Calculator },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <GraduationCap size={30} />
        <span>AttendEase</span>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <nav>
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className={`menu-item ${index === 0 ? "active" : ""}`}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </div>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="menu-item">
          <UserRound size={19} />
          <span>My Profile</span>
        </div>

        <div className="menu-item">
          <Settings size={19} />
          <span>Settings</span>
        </div>

        <div className="profile-mini">
          <div className="avatar">S</div>
          <div>
            <strong>Shrinidhi Bhat</strong>
            <small>Computer Science</small>
          </div>
        </div>
      </div>
    </aside>
  );
}
