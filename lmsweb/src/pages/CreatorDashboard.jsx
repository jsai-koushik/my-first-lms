import { useState } from 'react';
import '../styles/Dashboard.css';

const CreatorDashboard = () => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const content = [
    { id: 1, title: 'Introduction to React', type: 'Video', status: 'Published', views: 1234, version: '1.2' },
    { id: 2, title: 'CSS Grid Tutorial', type: 'PDF', status: 'Under Review', views: 0, version: '1.0' },
    { id: 3, title: 'JavaScript Quiz', type: 'Quiz', status: 'Published', views: 567, version: '2.1' },
    { id: 4, title: 'Python Basics', type: 'Video', status: 'Draft', views: 0, version: '1.0' }
  ];

  const versionHistory = [
    { id: 1, content: 'Introduction to React', version: '1.2', date: '2024-03-15', changes: 'Updated examples' },
    { id: 2, content: 'Introduction to React', version: '1.1', date: '2024-03-10', changes: 'Fixed typos' },
    { id: 3, content: 'JavaScript Quiz', version: '2.1', date: '2024-03-12', changes: 'Added new questions' },
    { id: 4, content: 'JavaScript Quiz', version: '2.0', date: '2024-03-05', changes: 'Major update' }
  ];

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Content Creator Dashboard</h1>
        <button className="btn btn-primary" onClick={() => setShowUploadModal(true)}>
          Upload Learning Materials
        </button>
      </div>

      <div className="row mb-4">
        <div className="col-md-3">
          <div className="stat-card" style={{ backgroundColor: '#3b82f6' }}>
            <p>Total Content</p>
            <h3>{content.length}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="stat-card" style={{ backgroundColor: '#10b981' }}>
            <p>Published</p>
            <h3>{content.filter(c => c.status === 'Published').length}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="stat-card" style={{ backgroundColor: '#f59e0b' }}>
            <p>Under Review</p>
            <h3>{content.filter(c => c.status === 'Under Review').length}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="stat-card" style={{ backgroundColor: '#8b5cf6' }}>
            <p>Total Views</p>
            <h3>{content.reduce((sum, c) => sum + c.views, 0)}</h3>
          </div>
        </div>
      </div>

      <div className="content-card mb-4">
        <h4 className="mb-3">My Content</h4>
        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Title</th>
                <th>Type</th>
                <th>Version</th>
                <th>Status</th>
                <th>Views</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {content.map(item => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td><span className="badge bg-secondary">{item.type}</span></td>
                  <td>{item.version}</td>
                  <td>
                    <span className={`badge bg-${
                      item.status === 'Published' ? 'success' :
                      item.status === 'Under Review' ? 'warning' : 'secondary'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td>{item.views}</td>
                  <td>
                    <button className="btn btn-sm btn-primary me-2">Edit</button>
                    <button className="btn btn-sm btn-outline-secondary">Preview</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="content-card mb-4">
        <h4 className="mb-3">Content Review Status</h4>
        <div className="row">
          {content.filter(c => c.status !== 'Published').map(item => (
            <div className="col-md-6 mb-3" key={item.id}>
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h6 className="mb-1">{item.title}</h6>
                      <small className="text-muted">{item.type} • Version {item.version}</small>
                    </div>
                    <span className={`badge bg-${
                      item.status === 'Under Review' ? 'warning' : 'secondary'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  {item.status === 'Under Review' && (
                    <div className="mt-3">
                      <small className="text-muted">⏳ Awaiting admin approval</small>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="content-card">
        <h4 className="mb-3">Version History</h4>
        <div className="table-responsive">
          <table className="table table-sm">
            <thead>
              <tr>
                <th>Content</th>
                <th>Version</th>
                <th>Date</th>
                <th>Changes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {versionHistory.map(item => (
                <tr key={item.id}>
                  <td>{item.content}</td>
                  <td><span className="badge bg-info">{item.version}</span></td>
                  <td>{item.date}</td>
                  <td><small>{item.changes}</small></td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary">Restore</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showUploadModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Upload Learning Materials</h5>
                <button type="button" className="btn-close" onClick={() => setShowUploadModal(false)}></button>
              </div>
              <div className="modal-body">
                <form>
                  <div className="mb-3">
                    <label className="form-label">Content Title</label>
                    <input type="text" className="form-control" placeholder="Enter content title" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Content Type</label>
                    <select className="form-select">
                      <option value="video">Video</option>
                      <option value="pdf">PDF Document</option>
                      <option value="quiz">Quiz</option>
                      <option value="article">Article</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Upload File</label>
                    <input 
                      type="file" 
                      className="form-control" 
                      onChange={handleFileChange}
                      accept=".pdf,.mp4,.mov,.avi"
                    />
                    {selectedFile && (
                      <div className="mt-2">
                        <small className="text-success">✓ Selected: {selectedFile.name}</small>
                      </div>
                    )}
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea className="form-control" rows="3" placeholder="Describe the content..."></textarea>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Category</label>
                    <select className="form-select">
                      <option>Programming</option>
                      <option>Data Science</option>
                      <option>Design</option>
                      <option>Business</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Tags (comma separated)</label>
                    <input type="text" className="form-control" placeholder="react, javascript, frontend" />
                  </div>
                </form>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowUploadModal(false)}>Cancel</button>
                <button type="button" className="btn btn-primary" onClick={() => setShowUploadModal(false)}>Upload Content</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatorDashboard;
