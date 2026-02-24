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

export async function GET() {
    try {
        const projects = getProjects();
        return NextResponse.json(projects);
    } catch (_error) {
        return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const newProject: Project = await request.json();
        const projects = getProjects();

        // Simple ID generation
        const maxId = projects.reduce((max: number, p: Project) => (p.id > max ? p.id : max), 0);
        newProject.id = maxId + 1;

        projects.push(newProject);
        saveProjects(projects);

        return NextResponse.json(newProject, { status: 201 });
    } catch (_error) {
        return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
    }
}
