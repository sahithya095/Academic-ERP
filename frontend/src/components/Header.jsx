
import "../styles/Header.css";

function Header() {
    return (
        <header className="header">
            <div className="brand">
                <div className="brand-icon">A</div>

                <div>
                    <h1>Academic ERP</h1>
                    <p>Student Course Management System</p>
                </div>
            </div>

            <div className="student-info">
                <div className="avatar">S</div>

                <div>
                    <strong>Demo Student</strong>
                    <span>Student ID: 1</span>
                </div>
            </div>
        </header>
    );
}

export default Header;
