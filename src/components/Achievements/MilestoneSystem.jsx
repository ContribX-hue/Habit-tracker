import React from 'react';
import styles from '../../css/MilestoneSystem.module.css';
import { FaTrophy, FaMedal, FaStar } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const milestoneTypes = {
  STREAK: 'streak',
  TOTAL_COMPLETIONS: 'total_completions',
  PERFECT_WEEK: 'perfect_week'
};

const milestoneConfigs = {
  [milestoneTypes.STREAK]: [
    { threshold: 7, icon: <FaMedal />, title: 'Week Warrior', description: '7 day streak!' },
    { threshold: 30, icon: <FaTrophy />, title: 'Monthly Master', description: '30 day streak!' },
    { threshold: 100, icon: <FaStar />, title: 'Habit Hero', description: '100 day streak!' },
  ],
  [milestoneTypes.TOTAL_COMPLETIONS]: [
    { threshold: 50, icon: <FaMedal />, title: 'Dedicated', description: '50 total completions' },
    { threshold: 100, icon: <FaTrophy />, title: 'Centurion', description: '100 total completions' },
    { threshold: 365, icon: <FaStar />, title: 'Yearly Champion', description: '365 total completions' },
  ],
  [milestoneTypes.PERFECT_WEEK]: [
    { threshold: 1, icon: <FaMedal />, title: 'Perfect Week', description: 'Completed all habits for a week!' },
  ]
};

function MilestoneSystem({ habit }) {
  const { completedDays, frequency } = habit;
  
  const calculateProgress = (type) => {
    switch(type) {
      case milestoneTypes.STREAK:
        return calculateCurrentStreak();
      case milestoneTypes.TOTAL_COMPLETIONS:
        return completedDays.length;
      case milestoneTypes.PERFECT_WEEK:
        return calculatePerfectWeeks();
      default:
        return 0;
    }
  };

  const calculateCurrentStreak = () => {
    // Implementation will use the existing streak calculation logic
    return completedDays.length > 0 ? completedDays.length : 0;
  };

  const calculatePerfectWeeks = () => {
    // Basic implementation - can be enhanced
    return Math.floor(completedDays.length / 7);
  };

  const renderMilestone = (type, config) => {
    const progress = calculateProgress(type);
    const achieved = progress >= config.threshold;

    return (
      <motion.div
        key={config.title}
        className={`${styles.milestone} ${achieved ? styles.achieved : ''}`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className={styles.milestoneIcon}>
          {config.icon}
        </div>
        <div className={styles.milestoneInfo}>
          <h3>{config.title}</h3>
          <p>{config.description}</p>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill} 
              style={{ width: `${Math.min((progress / config.threshold) * 100, 100)}%` }}
            />
          </div>
          <span className={styles.progressText}>
            {progress}/{config.threshold}
          </span>
        </div>
      </motion.div>
    );
  };

  return (
    <div className={styles.milestoneSystem}>
      <h2>Milestones</h2>
      <div className={styles.milestonesGrid}>
        {Object.entries(milestoneConfigs).map(([type, configs]) => (
          <div key={type} className={styles.milestoneCategory}>
            {configs.map(config => renderMilestone(type, config))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MilestoneSystem;