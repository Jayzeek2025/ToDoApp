import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import PropTypes from 'prop-types';

function Task({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      onEdit(task.id, editValue);
      setIsEditing(false);
    }
  }

  return (
    <li
      className={`${task.completed ? 'completed' : ''} ${isEditing ? 'editing' : ''}`}
    >
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />

        <label>
          <span className="description">{task.title}</span>
          <span className="created">
            created {formatDistanceToNow(new Date(task.createdAt))} ago
          </span>
        </label>

        <button
          className="icon icon-edit"
          onClick={() => setIsEditing(true)}
        ></button>

        <button
          className="icon icon-destroy"
          onClick={() => onDelete(task.id)}
        ></button>
      </div>

      <input
        className="edit"
        value={editValue}
        onChange={(e) => setEditValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />
    </li>
  );
}

Task.propTypes = {
  task: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    completed: PropTypes.bool.isRequired,
    createdAt: PropTypes.number.isRequired,
  }).isRequired,
  onToggle: PropTypes.func,
  onDelete: PropTypes.func,
  onEdit: PropTypes.func,
};

Task.defaultProps = {
  onToggle: () => {},
  onDelete: () => {},
  onEdit: () => {},
};

export default Task;
