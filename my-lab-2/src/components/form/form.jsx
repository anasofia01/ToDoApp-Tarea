import { useState } from 'react';
import PropTypes from 'prop-types';
import './form.css';

const TaskForm = ({ addTask }) => {
	const [newTask, setNewTask] = useState('');
	const [priority, setPriority] = useState('baja');

	const handleSubmit = (e) => {
		e.preventDefault();
		if (newTask.trim() === '') return;
		addTask(newTask, priority);
		setNewTask('');
		setPriority('baja');
	};

	return (
		<form onSubmit={handleSubmit} className='task-form'>
			<input type='text' value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder='Add new task...' />
			<select value={priority} onChange={(e) => setPriority(e.target.value)}>
				<option value='baja'>Baja</option>
				<option value='media'>Media</option>
				<option value='alta'>Alta</option>
			</select>
			<button type='submit'>Add</button>
		</form>
	);
};

TaskForm.propTypes = {
	addTask: PropTypes.func.isRequired,
};

export default TaskForm;
