import{CalendarDays,LayoutDashboard,ListChecks,CalendarClock,Bell,ChevronDown,BookOpen} from "lucide-react";
import "../styles/Navbar.css";
function Navbar({activePage,onNavigate,profile}) {
    const avatarLetter = profile.name.trim()?
    profile.name.trim().charAt(0).toUpperCase():"U";
    return (
        <header className="top-navbar">
            <div className="navbar-logo">
                <div className="logo-icon">
                    <CalendarDays size={24} />
                </div>
                <div className="logo-text">
                    <h2>dayflow</h2>
                    <span>MAKE EVERY DAY COUNT</span>
                </div>
            </div>
            <nav className="navbar-links">
                <button className={`nav-link ${activePage === "dashboard" ? "active" : ""}`}
                onClick={() => onNavigate("dashboard")}>
                    <LayoutDashboard size={18} /> Dashboard
                </button>
                <button className="nav-link" onClick={() => onNavigate("activities")}>
                    <ListChecks size={18}/>Activities
                </button>
                <button className="nav-link" onClick={() => onNavigate("planner")}>
                    <CalendarClock size={18}/> Planner
                </button>
                <button className={`nav-link ${activePage === "deadlines" ? "active" : ""}`}
                onClick={() => onNavigate("deadlines")}>
                    <CalendarClock size={18}/> Deadlines
                </button>
                <button className={`nav-link ${activePage === "projectGuide" ? "active" : ""}`}
                onClick={() => onNavigate("projectGuide")}>
                    <BookOpen size={18} />Project Guide
                </button>
            </nav>
            <div className="navbar-user"   
                onClick={() => onNavigate("settings")}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " "){
                        event.preventDefault(); onNavigate("settings");
                    }
                }}>
                <button className="notification-button" 
                aria-label="notifications"
                onClick={(event)=> event.stopPropagation()}>
                    <Bell size={20} />
                </button>
                <div className="user-avatar"> {avatarLetter}</div>
                <div className="user-info">
                    <h4>{profile.name || "Welcome back!"}</h4>
                    <span>{profile.email || "Your workspace"}</span>
                </div>
                <ChevronDown size={17} />
            </div>
        </header>
    );
}
export default Navbar;

