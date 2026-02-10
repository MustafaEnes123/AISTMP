import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

interface FileInfo {
    name: string;
    type: 'file' | 'directory';
    size: number;
    modified: string;
}

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const folderPath = searchParams.get('path');

        if (!folderPath) {
            return NextResponse.json(
                { success: false, error: 'Folder path required' },
                { status: 400 }
            );
        }

        // Check if path exists
        try {
            await fs.access(folderPath);
        } catch {
            return NextResponse.json(
                { success: false, error: 'Folder does not exist or is not accessible' },
                { status: 404 }
            );
        }

        const entries = await fs.readdir(folderPath, { withFileTypes: true });

        const files: FileInfo[] = await Promise.all(
            entries.map(async (entry) => {
                const fullPath = path.join(folderPath, entry.name);
                const stats = await fs.stat(fullPath);

                return {
                    name: entry.name,
                    type: entry.isDirectory() ? 'directory' : 'file',
                    size: stats.size,
                    modified: stats.mtime.toISOString(),
                };
            })
        );

        // Sort: directories first, then files, alphabetically
        files.sort((a, b) => {
            if (a.type !== b.type) {
                return a.type === 'directory' ? -1 : 1;
            }
            return a.name.localeCompare(b.name);
        });

        return NextResponse.json({ success: true, data: files });
    } catch (error) {
        return NextResponse.json(
            { success: false, error: String(error) },
            { status: 500 }
        );
    }
}

// Validate folder path
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { path: folderPath } = body;

        if (!folderPath) {
            return NextResponse.json(
                { success: false, error: 'Folder path required' },
                { status: 400 }
            );
        }

        try {
            const stats = await fs.stat(folderPath);

            if (!stats.isDirectory()) {
                return NextResponse.json({
                    success: false,
                    error: 'Path is not a directory',
                    valid: false,
                });
            }

            // Try to write a test file to check write permissions
            const testFile = path.join(folderPath, '.aistmp-test');
            await fs.writeFile(testFile, 'test');
            await fs.unlink(testFile);

            return NextResponse.json({
                success: true,
                valid: true,
                message: 'Folder is valid and writable',
            });
        } catch (error) {
            return NextResponse.json({
                success: false,
                valid: false,
                error: 'Folder is not accessible or writable',
            });
        }
    } catch (error) {
        return NextResponse.json(
            { success: false, error: String(error) },
            { status: 500 }
        );
    }
}
