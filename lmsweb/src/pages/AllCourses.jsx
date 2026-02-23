import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Dashboard.css';
import { courses } from '../data/dummyData';

const AllCourses = () => {
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [allCourses, setAllCourses] = useState(() => {
    const created = JSON.parse(localStorage.getItem('createdCourses') || '[]');
    return [...courses.filter(c => c.status === 'Active'), ...created];
  });
  const navigate = useNavigate();

  const handleEnroll = (courseId) => {
    if (!enrolledCourses.includes(courseId)) {
      setEnrolledCourses([...enrolledCourses, courseId]);
      localStorage.setItem('enrolledCourses', JSON.stringify([...enrolledCourses, courseId]));
    }
  };

  return (
    <div>
      <h1 className="mb-4">All Courses</h1>
      <div className="row">
        {allCourses.map(course => (
          <div className="col-md-4 mb-4" key={course.id}>
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">{course.name}</h5>
                <p className="text-muted mb-2">Instructor: {course.instructor}</p>
                <p className="text-muted mb-3">
                  <small>👥 {course.students} students • 📝 {course.assignments} assignments</small>
                </p>
                {enrolledCourses.includes(course.id) ? (
                  <button className="btn btn-success w-100" disabled>✓ Enrolled</button>
                ) : (
                  <button className="btn btn-primary w-100" onClick={() => handleEnroll(course.id)}>
                    Enroll Now
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllCourses;
