"use client";

import { useState, useEffect } from 'react';
import styles from './Admin.module.css';
import { Project } from '@/types';

type Message = {
    id: number;
    name: string;
    email: string;
    message: string;
    date: string;
};

export default function Admin() {
    const [activeTab, setActiveTab] = useState<'projects' | 'messages'>('projects');
    const [projects, setProjects] = useState<Project[]>([]);
    const [messages, setMessages] = useState<Message[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentProject, setCurrentProject] = useState<Partial<Project>>({});



    const fetchProjects = async () => {
        try {
            const res = await fetch('/api/projects');
            if (!res.ok) throw new Error('Failed to fetch');
            const data = await res.json();
            if (Array.isArray(data)) setProjects(data);
            else setProjects([]);
        } catch (error) {
            console.error('Error fetching projects:', error);
            setProjects([]);
        }
    };

    const fetchMessages = async () => {
        try {
            const res = await fetch('/api/contact');
            if (!res.ok) throw new Error('Failed to fetch');
            const data = await res.json();
            if (Array.isArray(data)) setMessages(data);
            else setMessages([]);
        } catch (error) {
            console.error('Error fetching messages:', error);
            setMessages([]);
        }
    };

    useEffect(() => {
        fetchProjects();
        fetchMessages();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isEditing && currentProject.id) {
            await fetch(`/api/projects/${currentProject.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(currentProject),
            });
        } else {
            await fetch('/api/projects', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(currentProject),
            });
        }
        setCurrentProject({});
        setIsEditing(false);
        fetchProjects();
    };

    const handleDelete = async (id: number) => {
        if (confirm('Are you sure you want to delete this project?')) {
            await fetch(`/api/projects/${id}`, { method: 'DELETE' });
            fetchProjects();
        }
    };

    const handleEdit = (project: Project) => {
        setCurrentProject(project);
        setIsEditing(true);
    };

    return (
        <div className={styles.admin}>
            <div className={styles.container}>
                <h1 className={styles.heading}>Admin Dashboard</h1>

                <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem' }}>
                    <button
                        onClick={() => setActiveTab('projects')}
                        className={styles.btn}
                        style={{ opacity: activeTab === 'projects' ? 1 : 0.5 }}
                    >
                        Projects
                    </button>
                    <button
                        onClick={() => setActiveTab('messages')}
                        className={styles.btn}
                        style={{ opacity: activeTab === 'messages' ? 1 : 0.5 }}
                    >
                        Inbox ({messages.length})
                    </button>
                </div>

                {activeTab === 'projects' ? (
                    <>
                        <form className={styles.form} onSubmit={handleSubmit}>
                            <h2 className={styles.formTitle}>{isEditing ? 'Edit Project' : 'Add New Project'}</h2>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Title</label>
                                <input
                                    className={styles.input}
                                    type="text"
                                    value={currentProject.title || ''}
                                    onChange={(e) => setCurrentProject({ ...currentProject, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Category</label>
                                <select
                                    className={styles.select}
                                    value={currentProject.category || ''}
                                    onChange={(e) => setCurrentProject({ ...currentProject, category: e.target.value })}
                                    required
                                >
                                    <option value="">Select Category</option>
                                    <option value="Robotics">Robotics</option>
                                    <option value="Software">Software</option>
                                    <option value="R&D">R&D</option>
                                </select>
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Description</label>
                                <textarea
                                    className={styles.textarea}
                                    value={currentProject.description || ''}
                                    onChange={(e) => setCurrentProject({ ...currentProject, description: e.target.value })}
                                    required
                                />
                            </div>
                            <button type="submit" className={styles.btn}>
                                {isEditing ? 'Update Project' : 'Add Project'}
                            </button>
                            {isEditing && (
                                <button
                                    type="button"
                                    className={`${styles.btn} ${styles.btnCancel}`}
                                    onClick={() => {
                                        setIsEditing(false);
                                        setCurrentProject({});
                                    }}
                                >
                                    Cancel
                                </button>
                            )}
                        </form>

                        <table className={styles.table}>
                            <thead className={styles.thead}>
                                <tr className={styles.tr}>
                                    <th className={styles.th}>Title</th>
                                    <th className={styles.th}>Category</th>
                                    <th className={styles.th}>Description</th>
                                    <th className={styles.th}>Actions</th>
                                </tr>
                            </thead>
                            <tbody className={styles.tbody}>
                                {projects.map((project) => (
                                    <tr key={project.id} className={styles.tr}>
                                        <td className={styles.td} data-label="Title">{project.title}</td>
                                        <td className={styles.td} data-label="Category">{project.category}</td>
                                        <td className={styles.td} data-label="Description">
                                            {project.description ? (
                                                project.description.length > 50
                                                    ? `${project.description.substring(0, 50)}...`
                                                    : project.description
                                            ) : '-'}
                                        </td>
                                        <td className={styles.td} data-label="Actions">
                                            <div className={styles.actions}>
                                                <button className={styles.btnEdit} onClick={() => handleEdit(project)}>Edit</button>
                                                <button className={styles.btnDelete} onClick={() => handleDelete(project.id)}>Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </>
                ) : (
                    <div className={styles.form}>
                        <h2 className={styles.formTitle}>Messages</h2>
                        {messages.length === 0 ? (
                            <p style={{ color: 'var(--slate)' }}>No messages yet.</p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {messages.map((msg) => (
                                    <div key={msg.id} style={{
                                        backgroundColor: 'var(--charcoal)',
                                        padding: '1.5rem',
                                        borderRadius: '8px',
                                        border: '1px solid var(--slate)'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                            <h3 style={{ color: 'var(--electric-blue)', fontSize: '1.1rem' }}>{msg.name}</h3>
                                            <span style={{ color: 'var(--slate)', fontSize: '0.9rem' }}>
                                                {new Date(msg.date).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <p style={{ color: 'var(--light-slate)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                            {msg.email}
                                        </p>
                                        <p style={{ color: 'var(--white)', whiteSpace: 'pre-wrap' }}>
                                            {msg.message}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
