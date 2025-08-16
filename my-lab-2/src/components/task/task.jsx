import PropTypes from 'prop-types';
import './task.css';

const TaskList = ({ tasks, deleteTask }) => {
	return (
		<div className='task-list'>
			{tasks.length === 0 ? (
				<p className='no-tasks'>There are no tasks</p>
			) : (
				tasks.map((task) => (
					<div key={task.id} className={`task-card ${task.priority} ${task.completed ? 'completed' : ''}`}>
						<div className='task-content'>
							<span className={`priority-tag ${task.priority.toLowerCase()}`}>{task.priority}</span>
							<span className='task-text'>{task.text}</span>
						</div>
						<div className='task-buttons'>
							<button onClick={() => deleteTask(task.id)} className='delete-btn'>
								✖
							</button>
						</div>
					</div>
				))
			)}
		</div>
	);
};

TaskList.propTypes = {
	tasks: PropTypes.arrayOf(
		PropTypes.shape({
			id: PropTypes.number.isRequired,
			text: PropTypes.string.isRequired,
			priority: PropTypes.string.isRequired,
			completed: PropTypes.bool.isRequired,
		})
	).isRequired,
	deleteTask: PropTypes.func.isRequired,
	toggleTask: PropTypes.func.isRequired,
};

export default TaskList;
