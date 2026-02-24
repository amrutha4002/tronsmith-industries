import React from 'react';
import styles from './About.module.css';

const About = () => {
    return (
        <section id="about" className={styles.about}>
            <div className={styles.content}>
                <h2 className={styles.heading}>Who We Are</h2>
                <p className={styles.text}>
                    TronSmith Industries is a global leader in advanced robotics and autonomous systems.
                    We build machines that can go where you go and do what you do.
                </p>
                <p className={styles.text}>
                    Our mission is to create robots that improve the human experience, keeping people safe
                    and productive in unstructured environments.
                </p>
            </div>
            <div className={styles.imageWrapper}>
                <img src="/images/about-team.png" alt="TronSmith Team" className={styles.aboutImage} />
            </div>
        </section>
    );
};

export default About;
