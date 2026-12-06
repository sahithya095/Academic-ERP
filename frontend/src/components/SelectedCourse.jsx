
function SelectedCourse({ course, onRemove }) {
    return (
        <div className="selected-item">
            <div>
                <strong>{course.courseCode}</strong>
                <span>{course.courseName}</span>
            </div>

            <button
                className="remove-btn"
                onClick={() => onRemove(course.id)}
            >
                Remove
            </button>
        </div>
    );
}

export default SelectedCourse;
