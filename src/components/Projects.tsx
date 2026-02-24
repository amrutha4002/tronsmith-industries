"use client";

import { useEffect, useState } from "react";
import styles from "./Projects.module.css";

import { Project } from "@/types";

// Removed local Project type definition

type Category = "All" | "Robotics" | "Software" | "R&D";

export default function Projects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [activeFilter, setActiveFilter] = useState<Category>("All");

    // Fetch projects from API
    useEffect(() => {
        async function loadProjects() {
            try {
                const res = await fetch("/api/projects", { cache: "no-store" });
                if (!res.ok) throw new Error("Failed to fetch");
                const data = await res.json();
                if (Array.isArray(data)) {
                    setProjects(data);
                } else {
                    console.error("Projects data is not an array:", data);
                    setProjects([]);
                }
            } catch (error) {
                console.error("Error loading projects:", error);
                setProjects([]);
            }
        }
        loadProjects();
    }, []);

    const filteredProjects =
        activeFilter === "All"
            ? projects
            : projects.filter((p) => p.category === activeFilter);

    const categories: Category[] = ["All", "Robotics", "Software", "R&D"];

    return (
        <section id="projects" className={styles.projects}>
            <div className="container">
                <h2 className={styles.heading}>Featured Projects</h2>

                <div className={styles.filters}>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`${styles.filterBtn} ${activeFilter === cat ? styles.filterBtnActive : ""
                                }`}
                            onClick={() => setActiveFilter(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className={styles.grid}>
                    {filteredProjects.map((project) => (
                        <div key={project.id} className={styles.card}>
                            <div
                                className={styles.cardImage}
                                style={{
                                    backgroundImage: `url('/images/${project.category === 'Robotics' ? 'robotics.png' :
                                        project.category === 'Software' ? 'software.png' : 'rnd.png'
                                        }')`
                                }}
                            />
                            <div className={styles.cardOverlay}>
                                <span className={styles.cardCategory}>{project.category}</span>
                                <h3 className={styles.cardTitle}>{project.title}</h3>
                                <p className={styles.cardDescription}>{project.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
