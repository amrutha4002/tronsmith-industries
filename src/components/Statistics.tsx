"use client";

import { useEffect, useState, useRef } from 'react';
import { motion, useInView, useSpring, useMotionValue } from 'framer-motion';
import styles from './Statistics.module.css';

const stats = [
    { label: 'Projects Delivered', value: 150, suffix: '+' },
    { label: 'Years in R&D', value: 12, suffix: '' },
    { label: 'Happy Clients', value: 85, suffix: '%' },
    { label: 'Team Members', value: 40, suffix: '+' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { damping: 50, stiffness: 100 });
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [isInView, value, motionValue]);

    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        springValue.on("change", (latest) => {
            setDisplayValue(Math.floor(latest));
        });
        return () => springValue.destroy();
    }, [springValue]);

    return (
        <span ref={ref} className={styles.number}>
            {displayValue}{suffix}
        </span>
    );
}

export default function Statistics() {
    return (
        <section id="statistics" className={styles.statistics}>
            <div className="container">
                <div className={styles.grid}>
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            className={styles.statItem}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Counter value={stat.value} suffix={stat.suffix} />
                            <span className={styles.label}>{stat.label}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
