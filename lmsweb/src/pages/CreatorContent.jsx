import '../styles/Dashboard.css';

const CreatorContent = () => {
  const contentItems = [
    { id: 1, title: 'Introduction to React', type: 'Video', duration: '45 min', status: 'Published' },
    { id: 2, title: 'CSS Grid Tutorial', type: 'Article', duration: '15 min', status: 'Draft' },
    { id: 3, title: 'JavaScript Quiz', type: 'Quiz', duration: '30 min', status: 'Published' },
    { id: 4, title: 'Python Basics', type: 'Video', duration: '60 min', status: 'Review' }
  ];

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Content Library</h1>
        <button className="btn btn-primary">Create New</button>
      </div>
      <div className="row">
        {contentItems.map(item => (
          <div className="col-md-6" key={item.id}>
            <div className="content-card">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <h5>{item.title}</h5>
                <span className={`badge bg-${
                  item.status === 'Published' ? 'success' :
                  item.status === 'Draft' ? 'warning' : 'info'
                }`}>
                  {item.status}
                </span>
              </div>
              <div className="d-flex gap-3 mb-3">
                <span className="badge bg-secondary">{item.type}</span>
                <small className="text-muted">{item.duration}</small>
              </div>
              <div className="d-flex gap-2">
                <button className="btn btn-primary btn-sm flex-fill">Edit</button>
                <button className="btn btn-outline-secondary btn-sm flex-fill">Preview</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CreatorContent;
