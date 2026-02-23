import { useState, useEffect } from 'react';
import '../styles/Dashboard.css';
import { courses, assignments as assignmentsData } from '../data/dummyData';

const StudentDashboard = () => {
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState([]);
  const [assignmentsList] = useState(assignmentsData.slice(0, 3));

  useEffect(() => {
    const saved = localStorage.getItem('enrolledCourses');
    if (saved) {
      setEnrolledCourseIds(JSON.parse(saved));
    }
  }, []);

  const createdCourses = JSON.parse(localStorage.getItem('createdCourses') || '[]');
  const allCourses = [...courses, ...createdCourses];
  const enrolledCourses = allCourses.filter(c => enrolledCourseIds.includes(c.id));
  const grades = assignmentsData.filter(a => a.grade).slice(0, 3);

  return (
    <div>
      <h1 className="mb-4">Student Dashboard</h1>

      <div className="row mb-4">
        <div className="col-md-4">
          <div className="stat-card" style={{ backgroundColor: '#3b82f6' }}>
            <p>Enrolled Courses</p>
            <h3>{enrolledCourses.length}</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card" style={{ backgroundColor: '#10b981' }}>
            <p>Avg Progress</p>
            <h3>{enrolledCourses.length > 0 ? Math.round(enrolledCourses.reduce((sum, c) => sum + c.progress, 0) / enrolledCourses.length) : 0}%</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card" style={{ backgroundColor: '#f59e0b' }}>
            <p>Pending Assignments</p>
            <h3>{assignmentsList.filter(a => a.status === 'Pending').length}</h3>
          </div>
        </div>
      </div>

      <div className="content-card mb-4">
        <h4 className="mb-3">Enrolled Courses</h4>
        {enrolledCourses.length === 0 ? (
          <p className="text-muted">No courses enrolled yet. Browse all courses to enroll.</p>
        ) : (
          <div className="row">
            {enrolledCourses.map(course => (
              <div className="col-md-4 mb-3" key={course.id}>
                <div className="card">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="card-title mb-0">{course.name}</h5>
                      <span className="badge bg-primary">A</span>
                    </div>
                    <p className="text-muted small mb-3">{course.instructor}</p>
                    <div className="mb-2">
                      <div className="d-flex justify-content-between mb-1">
                        <small>Progress</small>
                        <small className="fw-bold">{course.progress}%</small>
                      </div>
                      <div className="progress progress-bar-custom">
                        <div className="progress-bar" style={{ width: `${course.progress}%` }}></div>
                      </div>
                    </div>
                    <button className="btn btn-sm btn-primary w-100 mt-2">Continue Learning</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="content-card">
            <h4 className="mb-3">Upcoming Assignments</h4>
            {assignmentsList.map(assignment => (
              <div className="list-item" key={assignment.id}>
                <div>
                  <h6 className="mb-1">{assignment.title}</h6>
                  <small className="text-muted">{assignment.course} • Due: {assignment.dueDate}</small>
                </div>
                <div className="d-flex gap-2 align-items-center">
                  <span className={`badge bg-${assignment.status === 'Pending' ? 'warning' : 'success'}`}>
                    {assignment.status}
                  </span>
                  {assignment.status === 'Pending' && (
                    <button className="btn btn-sm btn-primary" onClick={() => setShowSubmitModal(true)}>Submit</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="content-card">
            <h4 className="mb-3">View Grades</h4>
            <div className="table-responsive">
              <table className="table table-sm">
                <thead>
                  <tr>
                    <th>Course</th>
                    <th>Assignment</th>
                    <th>Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {grades.map(grade => (
                    <tr key={grade.id}>
                      <td><small>{grade.course}</small></td>
                      <td><small>{grade.title}</small></td>
                      <td><span className="badge bg-success">{grade.grade}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {showSubmitModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Submit Assignment</h5>
                <button type="button" className="btn-close" onClick={() => setShowSubmitModal(false)}></button>
              </div>
              <div className="modal-body">
                <form>
                  <div className="mb-3">
                    <label className="form-label">Assignment</label>
                    <select className="form-select">
                      {assignmentsList.filter(a => a.status === 'Pending').map(a => (
                        <option key={a.id} value={a.id}>{a.title}</option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Upload File</label>
                    <input type="file" className="form-control" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Comments (Optional)</label>
                    <textarea className="form-control" rows="3" placeholder="Add any comments..."></textarea>
                  </div>
                </form>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowSubmitModal(false)}>Cancel</button>
                <button type="button" className="btn btn-primary" onClick={() => setShowSubmitModal(false)}>Submit Assignment</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
