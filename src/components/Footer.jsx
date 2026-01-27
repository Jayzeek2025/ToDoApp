import TaskFilter from './TaskFilter.jsx';
import PropTypes from 'prop-types';


function Footer({ tasks, onClearCompleted, filter, setFilter }) {
  const remaining = tasks.filter(task => !task.completed).length;

  return (
    <footer className="footer">
      <span className="todo-count">
        {remaining} items left
      </span>

      <TaskFilter filter={filter} setFilter={setFilter} />

      <button
        className="clear-completed"
        onClick={onClearCompleted}
      >
        Clear completed
      </button>
    </footer>
  );
}

Footer.propTypes = {
  tasks: PropTypes.array.isRequired,
  onClearCompleted: PropTypes.func,
  filter: PropTypes.string,
  setFilter: PropTypes.func,
};

Footer.defaultProps = {
  onClearCompleted: () => {},
  filter: 'all',
  setFilter: () => {},
};

export default Footer;
