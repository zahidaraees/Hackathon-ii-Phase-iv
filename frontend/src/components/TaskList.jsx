import React from 'react';

const TaskList = ({ tasks, onToggle, onDelete }) => {
  if (!tasks || tasks.length === 0) {
    return <div className="task-list-empty">No tasks found. Add a new task to get started!</div>;
  }

  return (
    <div className="task-list">
      <h3>Tasks ({tasks.length})</h3>
      <ul className="task-items">
        {tasks.map((task) => (
          <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
            <div className="task-content">
              <h4>{task.title}</h4>
              {task.description && <p>{task.description}</p>}
              <div className="task-meta">
                <small>Created: {new Date(task.created_at).toLocaleString()}</small>
                {task.updated_at !== task.created_at && (
                  <small>Updated: {new Date(task.updated_at).toLocaleString()}</small>
                )}
              </div>
            </div>
            <div className="task-actions">
              <button 
                onClick={() => onToggle(task.id)}
                className={`btn ${task.completed ? 'btn-secondary' : 'btn-success'}`}
              >
                {task.completed ? 'Undo' : 'Complete'}
              </button>
              <button 
                onClick={() => onDelete(task.id)}
                className="btn btn-danger"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;