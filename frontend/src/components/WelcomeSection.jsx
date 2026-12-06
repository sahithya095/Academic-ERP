
import "../styles/Dashboard.css";

function WelcomeSection() {
    return (
        <section className="welcome">
            <div>
                <span className="eyebrow">STUDENT PORTAL</span>

                <h2>Course Selection</h2>

                <p>
                    Explore available courses and build your semester schedule.
                </p>
            </div>

            <div className="semester">
                <span>Academic Session</span>
                <strong>2026–2027</strong>
            </div>
        </section>
    );
}

export default WelcomeSection;
