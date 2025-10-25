import styles from '../../css/Achievements.module.css';

// stores
import { useDialogStore } from '../../stores/dialogStore';
import { useAchievementsStore } from '../../stores/achievementsStore';

// components
import SectionHeader from '../Containment/SectionHeader';
import Placeholder from '../Placeholder';
import RegularAchievementCard from './RegularAchievementCard';
import SecretAchievementCard from './SecretAchievementCard';

const publicUrl = process.env.PUBLIC_URL;

function Achievements() {

    const openDialog = useDialogStore((s) => s.open);

    const achievements = useAchievementsStore((s) => s.achievements);
    const regularAchievements = achievements.filter((a) => !a.isSecret);
    const secretAchievements = achievements.filter((a) => a.isSecret && a.isUnlocked);
    
    // Minor improvement: Sorting by unlockDate (newest first). 
    // The original logic was correct, but using Date.parse is slightly cleaner 
    // when comparing date strings/numbers in this way.
    const sortedSecretAchievements = secretAchievements.toSorted(
        (a, b) => Date.parse(b.unlockDate) - Date.parse(a.unlockDate)
    );

    const handleShowDetails = (a) => {
        // The dialog should only open for unlocked achievements. This check is correct.
        if (!a.isUnlocked) return; 

        openDialog({
            title: a.title,
            // Correctly formats the date for display
            subTitle: 'Unlock Date: ' + new Date(a.unlockDate).toLocaleDateString(), 
            imgSrc: `${publicUrl}/img/achievements/${a.id}.svg`,
            text: a.desc
        });
    };

    return (
        <div className={styles.achievements}>
            {/* Regular Achievements Section (Streaks) */}
            <section>
                <SectionHeader
                    title="Streaks"
                    btn="textButton"
                    btnText="Show info"
                    btnOnClick={() => openDialog({
                        text: 'To unlock an achievement, complete a streak of the required number of days in any of your habits.'
                    })}
                />

                <ul className={styles.regularAchievements}>
                    {regularAchievements.map(
                        (a) => (
                            <RegularAchievementCard
                                key={a.id}
                                achievement={a}
                                imgSrc={`${publicUrl}/img/achievements/${a.id}.svg`}
                                onClick={() => handleShowDetails(a)}
                            />
                        )
                    )}
                </ul>
            </section>

            ---

            {/* Secret Achievements Section */}
            <section>
                <SectionHeader
                    title="Secret achievements"
                    btn="textButton"
                    btnText="Show info"
                    btnOnClick={() => openDialog({
                        text: 'Surprise! These achievements are like unicorns — rare and totally unexpected!\nUse the app regularly, and you might just unlock some hidden achievements along the way!'
                    })}
                />

                {/* Conditional rendering: show list if unlocked achievements exist, otherwise show placeholder */}
                {sortedSecretAchievements.length ? (
                    <ul className={styles.secretAchievements}>
                        {sortedSecretAchievements.map(
                            (a) => (
                                <SecretAchievementCard
                                    key={a.id}
                                    achievement={a}
                                    imgSrc={`${publicUrl}/img/achievements/${a.id}.svg`}
                                    onClick={() => handleShowDetails(a)}
                                />
                            )
                        )}
                    </ul>
                ) : (
                    <Placeholder
                        title="No secret achievements unlocked"
                        desc="Try exploring or playing to discover hidden achievements!"
                    />
                )}
            </section>
        </div>
    );
}

export default Achievements;