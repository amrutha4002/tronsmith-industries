import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

const dataFilePath = path.join(process.cwd(), 'src/data/messages.json');

type Message = {
    id: number;
    name: string;
    email: string;
    message: string;
    date: string;
};

function getMessages(): Message[] {
    if (!fs.existsSync(dataFilePath)) {
        return [];
    }
    const jsonData = fs.readFileSync(dataFilePath, 'utf8');
    try {
        return JSON.parse(jsonData);
    } catch {
        return [];
    }
}

function saveMessages(messages: Message[]) {
    fs.writeFileSync(dataFilePath, JSON.stringify(messages, null, 2));
}

export async function GET() {
    try {
        const messages = getMessages();
        return NextResponse.json(messages);
    } catch (_error) {
        return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const newMessage: Message = await request.json();
        const messages = getMessages();

        // Generate ID and Date
        const maxId = messages.reduce((max: number, m: Message) => (m.id > max ? m.id : max), 0);
        newMessage.id = maxId + 1;
        newMessage.date = new Date().toISOString();

        messages.unshift(newMessage); // Add to beginning
        saveMessages(messages);

        return NextResponse.json(newMessage, { status: 201 });
    } catch (_error) {
        return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
    }
}
