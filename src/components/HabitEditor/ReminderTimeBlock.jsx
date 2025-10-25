import styles from '../../css/ReminderTimeBlock.module.css';

function ReminderTimeBlock({ currentReminderTime, onChange }) {
	const reminderTime = currentReminderTime || '09:00';

	return (
		<section>
			<div className={styles.header}>
				<h3>Reminder Time</h3>
			</div>

			<input
				type="time"
				name="reminderTime"
				id="reminderTime"
				className={styles.input}
				value={reminderTime}
				onChange={(e) => onChange(e.target.value)}
			/>
		</section>
	);
}

export default ReminderTimeBlock;
