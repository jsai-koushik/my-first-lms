import { useState, useEffect } from 'react';
import '../styles/Dashboard.css';

const InstructorAssignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [showGradeModal, setShowGradeModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [grade, setGrade] = useState('');

  useEffect(() => {
    loadAssignments();
  }, []);

  const loadAssignments = () => {
    const submitted = JSON.parse(localStorage.getItem('submittedAssignments') || '[]');
    setAssignments(submitted);
  };

  const handleViewDetails = (assignment) => {
    setSelectedAssignment(assignment);
    setGrade(assignment.grade || '');
    setShowGradeModal(true);
  };

  const handleSubmitGrade = () => {
    const updatedAssignments = assignments.map(a => 
      a.id === selectedAssignment.id ? { ...a, grade } : a
    );
    
    localStorage.setItem('submittedAssignments', JSON.stringify(updatedAssignments));
    
    const gradedAssignments = JSON.parse(localStorage.getItem('gradedAssignments') || '[]');
    const existingIndex = gradedAssignments.findIndex(g => g.id === selectedAssignment.id);
    if (existingIndex >= 0) {
      gradedAssignments[existingIndex] = { ...selectedAssignment, grade };
    } else {
      gradedAssignments.push({ ...selectedAssignment, grade });
    }
    localStorage.setItem('gradedAssignments', JSON.stringify(gradedAssignments));
    
    setAssignments(updatedAssignments);
    setShowGradeModal(false);
  };

  return (
    <div>
      <h1 className="mb-4">Student Assignments</h1>

      <div className="content-card">
        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Student</th>
                <th>Assignment</th>
                <th>Course</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Grade</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map(assignment => (
                <tr key={assignment.id}>
                  <td>{assignment.student}</td>
                  <td>{assignment.title}</td>
                  <td>{assignment.course}</td>
                  <td>{assignment.dueDate}</td>
                  <td>
                    <span className="badge bg-success">{assignment.status}</span>
                  </td>
                  <td>
                    {assignment.grade ? (
                      <span className="badge bg-primary">{assignment.grade}</span>
                    ) : (
                      <span className="badge bg-warning">Not Graded</span>
                    )}
                  </td>
                  <td>
                    <button className="btn btn-sm btn-primary" onClick={() => handleViewDetails(assignment)}>
                      View & Grade
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showGradeModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Student Assignment Details</h5>
                <button type="button" className="btn-close" onClick={() => setShowGradeModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="row mb-3">
                  <div className="col-md-6">
                    <h6>Student Information</h6>
                    <p><strong>Name:</strong> {selectedAssignment?.student}</p>
                    <p><strong>Email:</strong> {selectedAssignment?.student?.toLowerCase().replace(' ', '')}@student.com</p>
                  </div>
                  <div className="col-md-6">
                    <h6>Assignment Information</h6>
                    <p><strong>Title:</strong> {selectedAssignment?.title}</p>
                    <p><strong>Course:</strong> {selectedAssignment?.course}</p>
                    <p><strong>Due Date:</strong> {selectedAssignment?.dueDate}</p>
                    <p><strong>Status:</strong> <span className="badge bg-success">{selectedAssignment?.status}</span></p>
                  </div>
                </div>
                <hr />
                <div className="mb-3">
                  <h6>Submission Details</h6>
                  <p><strong>Submitted On:</strong> {new Date().toLocaleDateString()}</p>
                  <p><strong>File:</strong> assignment_submission.pdf</p>
                </div>
                <hr />
                <div className="mb-3">
                  <label className="form-label"><strong>Assign Grade</strong></label>
                  <select className="form-select" value={grade} onChange={(e) => setGrade(e.target.value)}>
                    <option value="">Select Grade</option>
                    <option value="A">A (Excellent)</option>
                    <option value="A-">A- (Very Good)</option>
                    <option value="B+">B+ (Good)</option>
                    <option value="B">B (Above Average)</option>
                    <option value="B-">B- (Average)</option>
                    <option value="C+">C+ (Below Average)</option>
                    <option value="C">C (Poor)</option>
                    <option value="D">D (Very Poor)</option>
                    <option value="F">F (Fail)</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label"><strong>Feedback (Optional)</strong></label>
                  <textarea className="form-control" rows="3" placeholder="Add feedback for student..."></textarea>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowGradeModal(false)}>Cancel</button>
                <button type="button" className="btn btn-primary" onClick={handleSubmitGrade} disabled={!grade}>
                  Submit Grade
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstructorAssignments;
