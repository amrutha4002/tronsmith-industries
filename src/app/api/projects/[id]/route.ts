import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { Project } from '@/types';

export const dynamic = 'force-dynamic';

const dataFilePath = path.join(process.cwd(), 'src/data/projects.json');

// Removed local Project type definition

function getProjects(): Project[] {
    const jsonData = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(jsonData);
}

function saveProjects(projects: Project[]) {
    fs.writeFileSync(dataFilePath, JSON.stringify(projects, null, 2));
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id: idStr } = await params;
        const id = parseInt(idStr);
        const updates = await request.json();
        const projects = getProjects();

        const index = projects.findIndex((p: Project) => p.id === id);
        if (index === -1) {
            return NextResponse.json({ error: 'Project not found' }, { status: 404 });
        }

        projects[index] = { ...projects[index], ...updates };
        saveProjects(projects);

        return NextResponse.json(projects[index]);
    } catch (_error) {
        return NextResponse.json({ error: 'Failed to update project' }, { status: 500 });
    }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id: idStr } = await params;
        const id = parseInt(idStr);
        const projects = getProjects();

        const filteredProjects = projects.filter((p: Project) => p.id !== id);
        saveProjects(filteredProjects);

        return NextResponse.json({ message: 'Project deleted' });
    } catch (_error) {
        return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 });
    }
}
