export const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Student', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Instructor', status: 'Active' },
  { id: 3, name: 'Bob Wilson', email: 'bob@example.com', role: 'Student', status: 'Inactive' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Instructor', status: 'Active' },
  { id: 5, name: 'Charlie Davis', email: 'charlie@example.com', role: 'Student', status: 'Active' },
  { id: 6, name: 'Emma Wilson', email: 'emma@example.com', role: 'Content Creator', status: 'Active' }
];

export const courses = [
  { id: 1, name: 'Web Development', instructor: 'Dr. Smith', students: 45, assignments: 8, status: 'Active', progress: 75 },
  { id: 2, name: 'Data Structures', instructor: 'Prof. Johnson', students: 38, assignments: 12, status: 'Active', progress: 60 },
  { id: 3, name: 'Machine Learning', instructor: 'Dr. Brown', students: 52, assignments: 6, status: 'Draft', progress: 45 },
  { id: 4, name: 'Database Design', instructor: 'Prof. Davis', students: 30, assignments: 10, status: 'Active', progress: 80 },
  { id: 5, name: 'Mobile Development', instructor: 'Dr. Wilson', students: 28, assignments: 7, status: 'Active', progress: 55 }
];

export const assignments = [
  { id: 1, title: 'React Project', course: 'Web Development', student: 'John Doe', dueDate: '2024-03-20', status: 'Pending', grade: '' },
  { id: 2, title: 'Binary Trees', course: 'Data Structures', student: 'Jane Smith', dueDate: '2024-03-22', status: 'Submitted', grade: 'A' },
  { id: 3, title: 'CSS Grid Layout', course: 'Web Development', student: 'Bob Wilson', dueDate: '2024-03-25', status: 'Submitted', grade: 'B+' },
  { id: 4, title: 'Neural Networks', course: 'Machine Learning', student: 'Alice Brown', dueDate: '2024-03-28', status: 'Pending', grade: '' },
  { id: 5, title: 'SQL Queries', course: 'Database Design', student: 'Charlie Davis', dueDate: '2024-03-30', status: 'Submitted', grade: 'A-' }
];

export const announcements = [
  { id: 1, title: 'Welcome to the Course', course: 'Web Development', author: 'Dr. Smith', date: '2024-03-01', message: 'Welcome everyone! Looking forward to a great semester.' },
  { id: 2, title: 'Assignment Deadline Extended', course: 'Data Structures', author: 'Prof. Johnson', date: '2024-03-10', message: 'The assignment deadline has been extended to next week.' },
  { id: 3, title: 'Midterm Exam Schedule', course: 'Machine Learning', author: 'Dr. Brown', date: '2024-03-12', message: 'Midterm exams will be held on March 25th.' },
  { id: 4, title: 'Guest Lecture Tomorrow', course: 'Web Development', author: 'Dr. Smith', date: '2024-03-15', message: 'We have a special guest lecturer from Google tomorrow.' },
  { id: 5, title: 'Project Submission Guidelines', course: 'Database Design', author: 'Prof. Davis', date: '2024-03-18', message: 'Please follow the submission guidelines posted on the portal.' }
];
