import "../styles/Profile.css";
function StudentProfile() {
    return (
        <section className="profile-card">
            <div className="profile-avatar">S</div>

            <div>
                <h3>Demo Student</h3>
                <p>student@iiitb.ac.in</p>
                <span>Student ID: 1</span>
            </div>
        </section>
    );
}

export default StudentProfile;
