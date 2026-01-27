import PropTypes from 'prop-types';

function TaskFilter({ filter, setFilter }) {
  return (
    <ul className="filters">
      <li>
        <button
          className={filter === 'all' ? 'selected' : ''}
          onClick={() => setFilter('all')}
        >
          All
        </button>
      </li>
      <li>
        <button
          className={filter === 'active' ? 'selected' : ''}
          onClick={() => setFilter('active')}
        >
          Active
        </button>
      </li>
      <li>
        <button
          className={filter === 'completed' ? 'selected' : ''}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </li>
    </ul>
  );
}

TaskFilter.propTypes = {
  filter: PropTypes.string,
  setFilter: PropTypes.func,
};

TaskFilter.defaultProps = {
  filter: 'all',
  setFilter: () => {},
};

export default TaskFilter;
