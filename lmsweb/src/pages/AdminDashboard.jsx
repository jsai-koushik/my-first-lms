import { useState } from 'react';
import '../styles/Dashboard.css';
import { users, courses as coursesData } from '../data/dummyData';

const AdminDashboard = () => {
  const [usersList, setUsersList] = useState(users);
  const [coursesList] = useState(coursesData);

  const stats = [
    { label: 'Total Users', value: usersList.length, color: '#3b82f6', icon: '👥' },
    { label: 'Total Courses', value: coursesList.length, color: '#10b981', icon: '📚' },
    { label: 'Active Instructors', value: usersList.filter(u => u.role === 'Instructor' && u.status === 'Active').length, color: '#8b5cf6', icon: '👨🏫' },
    { label: 'Pending Approvals', value: coursesList.filter(c => c.status === 'Draft').length, color: '#f59e0b', icon: '⏳' }
  ];

  const pendingCourses = coursesList.filter(c => c.status === 'Draft');

  return (
    <div>
      <h1 className="mb-4">Admin Dashboard</h1>
      
      <div className="row mb-4">
        {stats.map((stat, index) => (
          <div className="col-md-3 mb-3" key={index}>
            <div className="stat-card" style={{ backgroundColor: stat.color }}>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="mb-1">{stat.label}</p>
                  <h3 className="mb-0">{stat.value}</h3>
                </div>
                <span style={{ fontSize: '2rem' }}>{stat.icon}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="content-card mb-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="mb-0">User Management</h4>
          <button className="btn btn-primary btn-sm">Add User</button>
        </div>
        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {usersList.map(user => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td><span className="badge bg-primary">{user.role}</span></td>
                  <td>
                    <span className={`badge bg-${user.status === 'Active' ? 'success' : 'secondary'}`}>
                      {user.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-2">View</button>
                    <button className="btn btn-sm btn-outline-warning me-2">Edit</button>
                    <button className="btn btn-sm btn-outline-danger">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="content-card">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="mb-0">Course Approval Section</h4>
          <span className="badge bg-warning">{pendingCourses.length} Pending</span>
        </div>
        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Course Title</th>
                <th>Instructor</th>
                <th>Students</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingCourses.map(course => (
                <tr key={course.id}>
                  <td>{course.name}</td>
                  <td>{course.instructor}</td>
                  <td>{course.students}</td>
                  <td>
                    <button className="btn btn-sm btn-success me-2">Approve</button>
                    <button className="btn btn-sm btn-danger me-2">Reject</button>
                    <button className="btn btn-sm btn-outline-secondary">Review</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
