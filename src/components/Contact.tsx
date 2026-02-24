"use client";

import { useState } from 'react';
import styles from './Contact.module.css';

export default function Contact() {
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus('submitting');

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message'),
        };

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error('Failed to send');

            setStatus('success');
            (e.target as HTMLFormElement).reset();
        } catch (error) {
            console.error(error);
            setStatus('error');
        }
    }

    return (
        <section id="contact" className={styles.contact}>
            <div className="container">
                <h2 className={styles.heading}>Get In Touch</h2>
                <p className={styles.subheading}>
                    Have a project in mind? We&apos;d love to hear from you. Send us a message and we&apos;ll get back to you as soon as possible.
                </p>

                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                            <label htmlFor="name" className={styles.label}>Name</label>
                            <input type="text" id="name" name="name" className={styles.input} required />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="email" className={styles.label}>Email</label>
                            <input type="email" id="email" name="email" className={styles.input} required />
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="message" className={styles.label}>Project Inquiry</label>
                        <textarea id="message" name="message" className={styles.textarea} required></textarea>
                    </div>

                    <button type="submit" className={styles.submitBtn} disabled={status === 'submitting'}>
                        {status === 'submitting' ? 'Sending...' : 'Send Message'}
                    </button>

                    {status === 'success' && (
                        <p className={styles.successMessage}>
                            Message sent successfully! We&apos;ll be in touch.
                        </p>
                    )}
                    {status === 'error' && (
                        <p className={styles.errorMessage}>
                            Failed to send message. Please try again.
                        </p>
                    )}
                </form>
            </div>
        </section>
    );
}
