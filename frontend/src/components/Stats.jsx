
import "../styles/Dashboard.css";

function Stats({ totalCourses, selectedCount }) {
    const statistics = [
        {
            label: "Available Courses",
            value: totalCourses,
        },
        {
            label: "Selected Courses",
            value: selectedCount,
        },
        {
            label: "Minimum Required",
            value: 4,
        },
        {
            label: "Maximum Allowed",
            value: 6,
        },
    ];

    return (
        <section className="stats">
            {statistics.map((item) => (
                <div className="stat-card" key={item.label}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                </div>
            ))}
        </section>
    );
}

export default Stats;
