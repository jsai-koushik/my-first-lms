import { useState, useEffect } from 'react';
import '../styles/Dashboard.css';
import { courses, assignments as assignmentsData } from '../data/dummyData';

const InstructorDashboard = () => {
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showAnnouncementForm, setShowAnnouncementForm] = useState(false);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [showGradeModal, setShowGradeModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [grade, setGrade] = useState('');
  const [coursesList] = useState(courses.slice(0, 3));
  const [assignmentsList, setAssignmentsList] = useState([]);

  useEffect(() => {
    loadAssignments();
  }, []);

  const loadAssignments = () => {
    const submitted = JSON.parse(localStorage.getItem('submittedAssignments') || '[]');
    setAssignmentsList([...assignmentsData, ...submitted]);
  };

  const handleShareAssignment = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newAssignment = {
      id: Date.now(),
      title: formData.get('title'),
      course: formData.get('course'),
      dueDate: formData.get('dueDate'),
      status: 'Pending',
      grade: ''
    };
    
    const existing = JSON.parse(localStorage.getItem('sharedAssignments') || '[]');
    localStorage.setItem('sharedAssignments', JSON.stringify([...existing, newAssignment]));
    setShowAssignmentModal(false);
  };

  const handleCreateCourse = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newCourse = {
      id: Date.now(),
      name: formData.get('courseName'),
      instructor: 'Instructor',
      students: 0,
      assignments: 0,
      status: 'Active',
      progress: 0
    };
    
    const existing = JSON.parse(localStorage.getItem('createdCourses') || '[]');
    localStorage.setItem('createdCourses', JSON.stringify([...existing, newCourse]));
    setShowCourseModal(false);
  };

  const handleGradeClick = (assignment) => {
    setSelectedAssignment(assignment);
    setGrade('');
    setShowGradeModal(true);
  };

  const handleSubmitGrade = () => {
    const updatedAssignments = assignmentsList.map(a => 
      a.id === selectedAssignment.id ? { ...a, grade } : a
    );
    
    const submitted = updatedAssignments.filter(a => a.student);
    localStorage.setItem('submittedAssignments', JSON.stringify(submitted));
    
    const gradedAssignments = JSON.parse(localStorage.getItem('gradedAssignments') || '[]');
    const existingIndex = gradedAssignments.findIndex(g => g.id === selectedAssignment.id);
    if (existingIndex >= 0) {
      gradedAssignments[existingIndex] = { ...selectedAssignment, grade };
    } else {
      gradedAssignments.push({ ...selectedAssignment, grade });
    }
    localStorage.setItem('gradedAssignments', JSON.stringify(gradedAssignments));
    
    setAssignmentsList(updatedAssignments);
    setShowGradeModal(false);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Instructor Dashboard</h1>
        <div>
          <button className="btn btn-success me-2" onClick={() => setShowAssignmentModal(true)}>Share Assignment</button>
          <button className="btn btn-primary" onClick={() => setShowCourseModal(true)}>Create Course</button>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-md-4">
          <div className="stat-card" style={{ backgroundColor: '#3b82f6' }}>
            <p>My Courses</p>
            <h3>{coursesList.length}</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card" style={{ backgroundColor: '#10b981' }}>
            <p>Total Students</p>
            <h3>{coursesList.reduce((sum, c) => sum + c.students, 0)}</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card" style={{ backgroundColor: '#f59e0b' }}>
            <p>Pending Grades</p>
            <h3>{assignmentsList.filter(a => !a.grade && a.status === 'Submitted').length}</h3>
          </div>
        </div>
      </div>

      <div className="content-card mb-4">
        <h4 className="mb-3">My Courses</h4>
        <div className="row">
          {coursesList.map(course => (
            <div className="col-md-4 mb-3" key={course.id}>
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">{course.name}</h5>
                  <p className="text-muted mb-2">{course.students} students • {course.assignments} assignments</p>
                  <span className={`badge bg-${course.status === 'Active' ? 'success' : 'warning'} mb-3`}>{course.status}</span>
                  <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-primary flex-fill">Manage</button>
                    <button className="btn btn-sm btn-outline-secondary flex-fill">Upload Content</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="content-card mb-4">
        <h4 className="mb-3">Grade Assignments</h4>
        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Student</th>
                <th>Assignment</th>
                <th>Course</th>
                <th>Due Date</th>
                <th>Grade</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {assignmentsList.map(assignment => (
                <tr key={assignment.id}>
                  <td>{assignment.student || '-'}</td>
                  <td>{assignment.title}</td>
                  <td>{assignment.course}</td>
                  <td>{assignment.dueDate}</td>
                  <td>
                    {assignment.grade ? (
                      <span className="badge bg-success">{assignment.grade}</span>
                    ) : (
                      <span className="badge bg-warning">Pending</span>
                    )}
                  </td>
                  <td>
                    {assignment.status === 'Submitted' && (
                      <button className="btn btn-sm btn-primary" onClick={() => handleGradeClick(assignment)}>Grade</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="content-card">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="mb-0">Post Announcement</h4>
          <button className="btn btn-sm btn-outline-primary" onClick={() => setShowAnnouncementForm(!showAnnouncementForm)}>
            {showAnnouncementForm ? 'Hide' : 'Show'} Form
          </button>
        </div>
        {showAnnouncementForm && (
          <form>
            <div className="mb-3">
              <label className="form-label">Course</label>
              <select className="form-select">
                {coursesList.map(course => (
                  <option key={course.id} value={course.id}>{course.name}</option>
                ))}
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input type="text" className="form-control" placeholder="Announcement title" />
            </div>
            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea className="form-control" rows="4" placeholder="Announcement message"></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Post Announcement</button>
          </form>
        )}
      </div>

      {showAssignmentModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Share Assignment</h5>
                <button type="button" className="btn-close" onClick={() => setShowAssignmentModal(false)}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleShareAssignment} id="assignmentForm">
                  <div className="mb-3">
                    <label className="form-label">Assignment Title</label>
                    <input type="text" name="title" className="form-control" required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Course</label>
                    <select name="course" className="form-select" required>
                      {coursesList.map(course => (
                        <option key={course.id} value={course.name}>{course.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Due Date</label>
                    <input type="date" name="dueDate" className="form-control" required />
                  </div>
                </form>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAssignmentModal(false)}>Cancel</button>
                <button type="submit" form="assignmentForm" className="btn btn-primary">Share Assignment</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showGradeModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Grade Assignment</h5>
                <button type="button" className="btn-close" onClick={() => setShowGradeModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Assignment</label>
                  <input type="text" className="form-control" value={selectedAssignment?.title} disabled />
                </div>
                <div className="mb-3">
                  <label className="form-label">Student</label>
                  <input type="text" className="form-control" value={selectedAssignment?.student} disabled />
                </div>
                <div className="mb-3">
                  <label className="form-label">Grade</label>
                  <select className="form-select" value={grade} onChange={(e) => setGrade(e.target.value)}>
                    <option value="">Select Grade</option>
                    <option value="A">A</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B">B</option>
                    <option value="B-">B-</option>
                    <option value="C+">C+</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                    <option value="F">F</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowGradeModal(false)}>Cancel</button>
                <button type="button" className="btn btn-primary" onClick={handleSubmitGrade}>Submit Grade</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showCourseModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Create New Course</h5>
                <button type="button" className="btn-close" onClick={() => setShowCourseModal(false)}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleCreateCourse} id="courseForm">
                  <div className="mb-3">
                    <label className="form-label">Course Name</label>
                    <input type="text" name="courseName" className="form-control" placeholder="Enter course name" required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea name="description" className="form-control" rows="3" placeholder="Course description"></textarea>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Category</label>
                    <select name="category" className="form-select">
                      <option>Programming</option>
                      <option>Data Science</option>
                      <option>Design</option>
                      <option>Business</option>
                    </select>
                  </div>
                </form>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowCourseModal(false)}>Cancel</button>
                <button type="submit" form="courseForm" className="btn btn-primary">Create Course</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstructorDashboard;
