import { useState } from 'react';
import PropTypes from 'prop-types';

function NewTaskForm({ onAdd }) {
  const [value, setValue] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!value.trim()) return;

    onAdd(value);
    setValue('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        className="new-todo"
        placeholder="What needs to be done?"
        autoFocus
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </form>
  );
}

NewTaskForm.propTypes = {
  onAdd: PropTypes.func,
};

NewTaskForm.defaultProps = {
  onAdd: () => {},
};

export default NewTaskForm;
