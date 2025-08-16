import './filter.css';

const Filter = ({ value = 'all', onFilterChange }) => {
	return (
		<div className='filter-container'>
			<label htmlFor='priorityFilter'>Filtrar por prioridad:</label>
			<select id='priorityFilter' value={value} onChange={(e) => onFilterChange(e.target.value)}>
				<option value='all'>Todas</option>
				<option value='baja'>Baja</option>
				<option value='media'>Media</option>
				<option value='alta'>Alta</option>
			</select>
		</div>
	);
};

export default Filter;
