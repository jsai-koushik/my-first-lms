import { useState } from 'react';
import { useParams } from 'react-router-dom';
import '../styles/Dashboard.css';

const CourseDetail = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');

  const course = {
    id: id,
    title: 'Web Development Fundamentals',
    instructor: 'Dr. Sarah Smith',
    description: 'Learn the fundamentals of web development including HTML, CSS, JavaScript, and modern frameworks. This comprehensive course covers everything from basic concepts to advanced techniques.',
    duration: '12 weeks',
    students: 245,
    rating: 4.8
  };

  const lessons = [
    { id: 1, title: 'Introduction to HTML', duration: '45 min', completed: true },
    { id: 2, title: 'CSS Basics', duration: '60 min', completed: true },
    { id: 3, title: 'JavaScript Fundamentals', duration: '90 min', completed: false },
    { id: 4, title: 'React Introduction', duration: '75 min', completed: false },
    { id: 5, title: 'Building Projects', duration: '120 min', completed: false }
  ];

  const assignments = [
    { id: 1, title: 'HTML Portfolio Page', dueDate: '2024-03-20', status: 'Submitted', grade: 'A' },
    { id: 2, title: 'CSS Grid Layout', dueDate: '2024-03-25', status: 'Pending', grade: '-' },
    { id: 3, title: 'JavaScript Calculator', dueDate: '2024-03-30', status: 'Not Started', grade: '-' }
  ];

  const discussions = [
    { id: 1, user: 'John Doe', topic: 'Question about CSS Flexbox', replies: 5, time: '2 hours ago' },
    { id: 2, user: 'Jane Smith', topic: 'Best practices for React hooks', replies: 12, time: '5 hours ago' },
    { id: 3, user: 'Bob Wilson', topic: 'Project deployment help needed', replies: 3, time: '1 day ago' }
  ];

  return (
    <div>
      <div className="content-card mb-4">
        <div className="row">
          <div className="col-md-8">
            <h1 className="mb-2">{course.title}</h1>
            <p className="text-muted mb-3">
              <span className="me-3">👨‍🏫 {course.instructor}</span>
              <span className="me-3">⭐ {course.rating}</span>
              <span className="me-3">👥 {course.students} students</span>
              <span>⏱️ {course.duration}</span>
            </p>
          </div>
          <div className="col-md-4 text-end">
            <button className="btn btn-primary mb-2">Enroll Now</button>
            <br />
            <button className="btn btn-outline-secondary">Add to Wishlist</button>
          </div>
        </div>
      </div>

      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button className={`nav-link ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
            Overview
          </button>
        </li>
        <li className="nav-item">
          <button className={`nav-link ${activeTab === 'lessons' ? 'active' : ''}`} onClick={() => setActiveTab('lessons')}>
            Lessons
          </button>
        </li>
        <li className="nav-item">
          <button className={`nav-link ${activeTab === 'assignments' ? 'active' : ''}`} onClick={() => setActiveTab('assignments')}>
            Assignments
          </button>
        </li>
        <li className="nav-item">
          <button className={`nav-link ${activeTab === 'discussions' ? 'active' : ''}`} onClick={() => setActiveTab('discussions')}>
            Discussions
          </button>
        </li>
      </ul>

      {activeTab === 'overview' && (
        <div className="content-card">
          <h4 className="mb-3">Course Description</h4>
          <p>{course.description}</p>
          <hr />
          <h5 className="mb-3">What you'll learn</h5>
          <ul>
            <li>Build responsive websites using HTML and CSS</li>
            <li>Master JavaScript fundamentals and ES6+ features</li>
            <li>Create interactive web applications with React</li>
            <li>Deploy projects to production environments</li>
          </ul>
        </div>
      )}

      {activeTab === 'lessons' && (
        <div className="content-card">
          <h4 className="mb-3">Course Lessons</h4>
          <div className="list-group">
            {lessons.map((lesson, index) => (
              <div className="list-group-item d-flex justify-content-between align-items-center" key={lesson.id}>
                <div className="d-flex align-items-center">
                  <span className="me-3">
                    {lesson.completed ? '✅' : `${index + 1}.`}
                  </span>
                  <div>
                    <h6 className="mb-0">{lesson.title}</h6>
                    <small className="text-muted">{lesson.duration}</small>
                  </div>
                </div>
                <button className="btn btn-sm btn-outline-primary">
                  {lesson.completed ? 'Review' : 'Start'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'assignments' && (
        <div className="content-card">
          <h4 className="mb-3">Assignments</h4>
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Assignment</th>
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
                      {assignment.grade !== '-' ? (
                        <span className="badge bg-primary">{assignment.grade}</span>
                      ) : (
                        <span className="text-muted">-</span>
                      )}
                    </td>
                    <td>
                      {assignment.status === 'Not Started' && (
                        <button className="btn btn-sm btn-primary">Start</button>
                      )}
                      {assignment.status === 'Pending' && (
                        <button className="btn btn-sm btn-warning">Submit</button>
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
      )}

      {activeTab === 'discussions' && (
        <div className="content-card">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="mb-0">Discussion Forum</h4>
            <button className="btn btn-primary btn-sm">New Topic</button>
          </div>
          <div className="list-group">
            {discussions.map(discussion => (
              <div className="list-group-item" key={discussion.id}>
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h6 className="mb-1">{discussion.topic}</h6>
                    <small className="text-muted">
                      Posted by {discussion.user} • {discussion.time} • {discussion.replies} replies
                    </small>
                  </div>
                  <button className="btn btn-sm btn-outline-primary">View</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseDetail;
