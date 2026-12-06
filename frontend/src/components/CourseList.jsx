
import CourseCard from "./CourseCard";
import "../styles/Courses.css";

function CourseList({
                        courses,
                        selectedCourses,
                        onSelect,
                        onRemove,
                    }) {
    const selectedIds = selectedCourses.map(
        (course) => course.id
    );

    const selectionLimitReached = selectedCourses.length >= 6;

    return (
        <section className="courses-section">

            <div className="section-heading">
                <div>
                    <h3>Available Courses</h3>
                    <p>Choose courses for your semester.</p>
                </div>

                <span>{courses.length} courses found</span>
            </div>

            {courses.length === 0 ? (
                <p className="empty">
                    No courses are currently available.
                </p>
            ) : (
                <div className="course-grid">

                    {courses.map((course) => (
                        <CourseCard
                            key={course.id}
                            course={course}
                            isSelected={selectedIds.includes(course.id)}
                            onSelect={onSelect}
                            onRemove={onRemove}
                            selectionLimitReached={selectionLimitReached}
                        />
                    ))}

                </div>
            )}

        </section>
    );
}

export default CourseList;
