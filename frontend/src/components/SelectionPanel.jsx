
import SelectedCourse from "./SelectedCourse";
import "../styles/Dashboard.css";

function SelectionPanel({
                            selectedCourses,
                            onRemove,
                            onFinalize,
                        }) {
    const selectedCount = selectedCourses.length;

    const progress = Math.min((selectedCount / 6) * 100, 100);

    return (
        <section className="selection-panel">

            <div className="selection-heading">
                <div>
                    <h3>Your Selected Courses</h3>

                    <p>
                        Select between 4 and 6 courses to finalize your selection.
                    </p>
                </div>

                <span className="count">
          {selectedCount} / 6
        </span>
            </div>

            <div className="progress">
                <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                />
            </div>

            {selectedCount === 0 ? (
                <p className="empty">
                    You haven't selected any courses yet.
                </p>
            ) : (
                <div className="selected-list">
                    {selectedCourses.map((course) => (
                        <SelectedCourse
                            key={course.id}
                            course={course}
                            onRemove={onRemove}
                        />
                    ))}
                </div>
            )}

            <button
                className="finalize-btn"
                onClick={onFinalize}
                disabled={selectedCount < 4 || selectedCount > 6}
            >
                Finalize Course Selection
            </button>

            {selectedCount < 4 && (
                <p className="hint">
                    Select {4 - selectedCount} more course(s) to finalize.
                </p>
            )}

        </section>
    );
}

export default SelectionPanel;
