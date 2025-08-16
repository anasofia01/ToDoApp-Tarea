import { useState, useEffect } from 'react';
import TaskList from '../components/task/task';
import TaskForm from '../components/form/form';
import Filter from '../components/filter/filter';
import './pageTodo.css';

const TodoPage = () => {
	const [tasks, setTasks] = useState(() => {
		const savedTasks = localStorage.getItem('tasks');
		return savedTasks ? JSON.parse(savedTasks) : [];
	});

	const [filter, setFilter] = useState('all');

	useEffect(() => {
		localStorage.setItem('tasks', JSON.stringify(tasks));
	}, [tasks]);

	const addTask = (text, priority) => {
		setTasks([...tasks, { id: Date.now(), text, priority, completed: false }]);
	};

	const deleteTask = (id) => {
		if (window.confirm('¿Seguro que quieres eliminar esta tarea?')) {
			setTasks(tasks.filter((task) => task.id !== id));
			alert('Tarea eliminada');
		}
	};

	const filteredTasks = tasks.filter((task) => {
		if (filter === 'all') return true;
		return task.priority === filter;
	});

	return (
		<div className='todo-page'>
			<h1 className='todo-title'>To Do App</h1>
			<TaskForm addTask={addTask} />
			<Filter value={filter} onFilterChange={setFilter} />
			<TaskList tasks={filteredTasks} deleteTask={deleteTask} />
		</div>
	);
};

export default TodoPage;
