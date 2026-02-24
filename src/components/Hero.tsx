import React from 'react';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section id="hero" className={styles.hero}>
            <div className={styles.heroBackground}>
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className={styles.heroVideo}
                >
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-robot-arm-working-in-a-futuristic-factory-33475-large.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
                <div className={styles.overlay}></div>
            </div>
            <div className={styles.content}>
                <h1 className={styles.headline}>Building the Future</h1>
                <h2 className={styles.subheadline}>Advanced Robotics & Autonomous Systems</h2>
                <button className="btn-primary">Explore Solutions</button>
            </div>
        </section>
    );
};

export default Hero;
