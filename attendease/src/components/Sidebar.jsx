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
  { name: "Bunk Calculator", icon: Calculator }
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside
      className="sidebar"
      style={{
        position: "sticky",
        top: 0,
        height: "100vh",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        overflow: "hidden"
      }}
    >
      <div className="brand" style={{ flexShrink: 0 }}>
        <GraduationCap size={30} />
        <span>AttendEase</span>
      </div>

      <p className="menu-heading" style={{ flexShrink: 0 }}>
        MAIN MENU
      </p>

      <nav style={{ flex: "1 1 auto", minHeight: 0, overflowY: "auto" }}>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`menu-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom" style={{ flexShrink: 0 }}>
        <button
          className={`menu-item ${
            activePage === "My Profile" ? "active" : ""
          }`}
          onClick={() => setActivePage("My Profile")}
        >
          <UserRound size={19} />
          <span>My Profile</span>
        </button>

        <button
          className={`menu-item ${
            activePage === "Settings" ? "active" : ""
          }`}
          onClick={() => setActivePage("Settings")}
        >
          <Settings size={19} />
          <span>Settings</span>
        </button>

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
}s