import '../styles/Dashboard.css';

const InstructorCourses = () => {
  const courses = [
    { id: 1, name: 'Web Development', students: 45, modules: 12, published: true },
    { id: 2, name: 'Data Structures', students: 38, modules: 15, published: true },
    { id: 3, name: 'Machine Learning', students: 52, modules: 10, published: false }
  ];

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>My Courses</h1>
        <button className="btn btn-primary">Create Course</button>
      </div>
      {courses.map(course => (
        <div className="content-card" key={course.id}>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h4>{course.name}</h4>
              <div className="d-flex gap-3">
                <small className="text-muted">{course.students} students</small>
                <small className="text-muted">{course.modules} modules</small>
                <span className={`badge bg-${course.published ? 'success' : 'warning'}`}>
                  {course.published ? 'Published' : 'Draft'}
                </span>
              </div>
            </div>
            <div>
              <button className="btn btn-primary me-2">Edit</button>
              <button className="btn btn-outline-secondary">View</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InstructorCourses;
