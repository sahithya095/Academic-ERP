
function Sidebar({ activePage, onPageChange }) {
    const menuItems = [
        { id: "dashboard", label: "Dashboard", icon: "⌂" },
        { id: "courses", label: "Available Courses", icon: "▤" },
        { id: "selection", label: "My Selection", icon: "✓" },
    ];

    return (
        <aside className="sidebar">
            <h3>STUDENT MENU</h3>

            <nav>
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        className={
                            activePage === item.id ? "nav-item active" : "nav-item"
                        }
                        onClick={() => onPageChange(item.id)}
                    >
                        <span>{item.icon}</span>
                        {item.label}
                    </button>
                ))}
            </nav>

            <div className="sidebar-footer">
                Academic ERP
                <span>Student Portal</span>
            </div>
        </aside>
    );
}

export default Sidebar;
