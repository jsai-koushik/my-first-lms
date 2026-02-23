import '../styles/Dashboard.css';

const StudentCourses = () => {
  const courses = [
    { id: 1, name: 'Web Development', instructor: 'Dr. Smith', progress: 75, enrolled: '2024-01-15' },
    { id: 2, name: 'Data Structures', instructor: 'Prof. Johnson', progress: 60, enrolled: '2024-01-20' },
    { id: 3, name: 'Machine Learning', instructor: 'Dr. Brown', progress: 45, enrolled: '2024-02-01' }
  ];

  return (
    <div>
      <h1 className="mb-4">My Courses</h1>
      <div className="row">
        {courses.map(course => (
          <div className="col-md-4" key={course.id}>
            <div className="content-card">
              <h5>{course.name}</h5>
              <p className="text-muted mb-3">Instructor: {course.instructor}</p>
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <small>Progress</small>
                  <small className="fw-bold">{course.progress}%</small>
                </div>
                <div className="progress progress-bar-custom">
                  <div className="progress-bar" style={{ width: `${course.progress}%` }}></div>
                </div>
              </div>
              <button className="btn btn-primary w-100">Continue Learning</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentCourses;
