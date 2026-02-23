import { useState, useEffect } from 'react';
import '../styles/Dashboard.css';
import { assignments as assignmentsData } from '../data/dummyData';

const StudentAssignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  useEffect(() => {
    loadAssignments();
  }, []);

  const loadAssignments = () => {
    const sharedAssignments = JSON.parse(localStorage.getItem('sharedAssignments') || '[]');
    const gradedAssignments = JSON.parse(localStorage.getItem('gradedAssignments') || '[]');
    
    const mergedAssignments = sharedAssignments.map(a => {
      const graded = gradedAssignments.find(g => g.id === a.id);
      return graded ? { ...a, grade: graded.grade } : a;
    });
    
    setAssignments([...assignmentsData, ...mergedAssignments]);
  };

  const handleSubmit = (assignment) => {
    setSelectedAssignment(assignment);
    setShowSubmitModal(true);
  };

  const handleSubmitAssignment = (e) => {
    e.preventDefault();
    const updatedAssignments = assignments.map(a => 
      a.id === selectedAssignment.id ? { ...a, status: 'Submitted', student: 'Current Student' } : a
    );
    
    const sharedAssignments = updatedAssignments.filter(a => !assignmentsData.find(d => d.id === a.id));
    localStorage.setItem('sharedAssignments', JSON.stringify(sharedAssignments));
    
    const submittedAssignments = JSON.parse(localStorage.getItem('submittedAssignments') || '[]');
    submittedAssignments.push({ ...selectedAssignment, status: 'Submitted', student: 'Current Student' });
    localStorage.setItem('submittedAssignments', JSON.stringify(submittedAssignments));
    
    setAssignments(updatedAssignments);
    setShowSubmitModal(false);
  };

  return (
    <div>
      <h1 className="mb-4">My Assignments</h1>

      <div className="content-card">
        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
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
                  <td>{assignment.title}</td>
                  <td>{assignment.course}</td>
                  <td>{assignment.dueDate}</td>
                  <td>
                    <span className={`badge bg-${
                      assignment.status === 'Submitted' ? 'success' :
                      assignment.status === 'Pending' ? 'warning' : 'secondary'
                    }`}>
                      {assignment.status}
                    </span>
                  </td>
                  <td>
                    {assignment.grade ? (
                      <span className="badge bg-primary">{assignment.grade}</span>
                    ) : (
                      <span className="text-muted">-</span>
                    )}
                  </td>
                  <td>
                    {assignment.status === 'Pending' && (
                      <button className="btn btn-sm btn-primary" onClick={() => handleSubmit(assignment)}>
                        Submit
                      </button>
                    )}
                    {assignment.status === 'Submitted' && (
                      <button className="btn btn-sm btn-outline-secondary">View</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
                <form onSubmit={handleSubmitAssignment} id="submitForm">
                  <div className="mb-3">
                    <label className="form-label">Assignment</label>
                    <input type="text" className="form-control" value={selectedAssignment?.title} disabled />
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
                <button type="submit" form="submitForm" className="btn btn-primary">Submit Assignment</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentAssignments;
