
function CourseCard({
                        course,
                        isSelected,
                        onSelect,
                        onRemove,
                        selectionLimitReached,
                    }) {
    const prerequisite = course.prerequisite
        ? `${course.prerequisite.courseCode} - ${course.prerequisite.courseName}`
        : "None";

    return (
        <article className="course-card">

            <div className="course-top">
        <span className="course-code">
          {course.courseCode}
        </span>

                <span className={isSelected ? "status selected" : "status"}>
          {isSelected ? "Selected" : "Available"}
        </span>
            </div>

            <h4>{course.courseName}</h4>

            <div className="course-detail">
                <span>Professor</span>
                <strong>{course.professor || "Not assigned"}</strong>
            </div>

            <div className="course-detail">
                <span>Prerequisite</span>
                <strong>{prerequisite}</strong>
            </div>

            {isSelected ? (
                <button
                    className="course-btn remove-course"
                    onClick={() => onRemove(course.id)}
                >
                    Remove Course
                </button>
            ) : (
                <button
                    className="course-btn"
                    onClick={() => onSelect(course.id)}
                    disabled={selectionLimitReached}
                >
                    {selectionLimitReached
                        ? "Maximum Reached"
                        : "Select Course"}
                </button>
            )}

        </article>
    );
}

export default CourseCard;
