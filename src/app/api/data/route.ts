import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

// Get configuration from headers (passed from client)
function getDataPath(request: NextRequest): string | null {
    return request.headers.get('x-data-path');
}

// Ensure directory exists
async function ensureDir(dirPath: string): Promise<void> {
    try {
        await fs.access(dirPath);
    } catch {
        await fs.mkdir(dirPath, { recursive: true });
    }
}

// Read JSON file
async function readJsonFile<T>(filePath: string): Promise<T | null> {
    try {
        const content = await fs.readFile(filePath, 'utf-8');
        return JSON.parse(content);
    } catch {
        return null;
    }
}

// Write JSON file
async function writeJsonFile<T>(filePath: string, data: T): Promise<void> {
    const dir = path.dirname(filePath);
    await ensureDir(dir);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

// GET - Read data
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const module = searchParams.get('module');
        const id = searchParams.get('id');
        const dataPath = getDataPath(request);

        if (!dataPath) {
            return NextResponse.json(
                { success: false, error: 'Data path not configured' },
                { status: 400 }
            );
        }

        if (!module) {
            return NextResponse.json(
                { success: false, error: 'Module name required' },
                { status: 400 }
            );
        }

        const filePath = path.join(dataPath, `${module}.json`);
        const data = await readJsonFile<Array<{ id: string }>>(filePath);

        if (id) {
            const item = data?.find((item) => item.id === id) || null;
            return NextResponse.json({ success: true, data: item });
        }

        return NextResponse.json({ success: true, data: data || [] });
    } catch (error) {
        return NextResponse.json(
            { success: false, error: String(error) },
            { status: 500 }
        );
    }
}

// POST - Create or Update data
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { module, data, action, id } = body;
        const dataPath = request.headers.get('x-data-path');

        if (!dataPath) {
            return NextResponse.json(
                { success: false, error: 'Data path not configured' },
                { status: 400 }
            );
        }

        if (!module || !data) {
            return NextResponse.json(
                { success: false, error: 'Module and data required' },
                { status: 400 }
            );
        }

        const filePath = path.join(dataPath, `${module}.json`);
        let existingData = await readJsonFile<Array<{ id: string }>>(filePath) || [];

        if (action === 'create') {
            existingData.push(data);
            await writeJsonFile(filePath, existingData);
            return NextResponse.json({ success: true, data });
        }

        if (action === 'update' && id) {
            const index = existingData.findIndex((item) => item.id === id);
            if (index === -1) {
                return NextResponse.json(
                    { success: false, error: 'Item not found' },
                    { status: 404 }
                );
            }
            existingData[index] = { ...existingData[index], ...data };
            await writeJsonFile(filePath, existingData);
            return NextResponse.json({ success: true, data: existingData[index] });
        }

        return NextResponse.json(
            { success: false, error: 'Invalid action' },
            { status: 400 }
        );
    } catch (error) {
        return NextResponse.json(
            { success: false, error: String(error) },
            { status: 500 }
        );
    }
}

// DELETE - Remove data
export async function DELETE(request: NextRequest) {
    try {
        const body = await request.json();
        const { module, id } = body;
        const dataPath = request.headers.get('x-data-path');

        if (!dataPath) {
            return NextResponse.json(
                { success: false, error: 'Data path not configured' },
                { status: 400 }
            );
        }

        if (!module || !id) {
            return NextResponse.json(
                { success: false, error: 'Module and ID required' },
                { status: 400 }
            );
        }

        const filePath = path.join(dataPath, `${module}.json`);
        let existingData = await readJsonFile<Array<{ id: string }>>(filePath) || [];

        const index = existingData.findIndex((item) => item.id === id);
        if (index === -1) {
            return NextResponse.json(
                { success: false, error: 'Item not found' },
                { status: 404 }
            );
        }

        existingData.splice(index, 1);
        await writeJsonFile(filePath, existingData);

        return NextResponse.json({ success: true, data: true });
    } catch (error) {
        return NextResponse.json(
            { success: false, error: String(error) },
            { status: 500 }
        );
    }
}
