import styles from '../../css/StartDateBlock.module.css';

function StartDateBlock({ currentStartDate, onChange }) {
	const today = new Date().toISOString().split('T')[0];
	const startDate = currentStartDate || today;

	return (
		<section>
			<div className={styles.header}>
				<h3>Start Date</h3>
			</div>

			<input
				type="date"
				name="startDate"
				id="startDate"
				className={styles.input}
				value={startDate}
				onChange={(e) => onChange(e.target.value)}
				max={today}
			/>
		</section>
	);
}

export default StartDateBlock;
