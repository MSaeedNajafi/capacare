import { NextRequest, NextResponse } from 'next/server';
import { join } from 'path';
import { writeFile, mkdir, unlink, readFile } from 'fs/promises';
import { backendClient } from '@/app/api/utils/sanity/backend-client';

// Define security constraints with clear limits for file handling
const ALLOWED_FILE_TYPES = ['application/pdf'];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB in bytes

// Helper function that manages temporary file storage
async function saveFileToDisk(file: File, filename: string): Promise<string> {
  // Ensure we have a safe place to store temporary files
  const uploadDir = join(process.cwd(), 'tmp-uploads');
  await mkdir(uploadDir, { recursive: true });

  const filepath = join(uploadDir, filename);
  const bytes = await file.arrayBuffer();
  await writeFile(filepath, Buffer.from(bytes));
  return filepath;
}

// Helper function that reads a file and converts it to a Buffer
async function fileToBuffer(filepath: string): Promise<Buffer> {
  return await readFile(filepath);
}

export async function POST(req: NextRequest) {
  let savedPaths: string[] = []; // Track files for cleanup

  try {
    const formData = await req.formData();

    // Extract and validate the uploaded files
    const pdfFile = formData.get('file') as File | null;
    const thumbnailFile = formData.get('thumbnail') as File | null;

    if (!pdfFile) {
      return NextResponse.json({ error: 'No PDF file provided' }, { status: 400 });
    }

    // Validate file type and size before processing
    if (!ALLOWED_FILE_TYPES.includes(pdfFile.type)) {
      return NextResponse.json({ error: 'Invalid file type. Only PDF files are allowed' }, { status: 415 });
    }

    if (pdfFile.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: `File size exceeds limit of ${MAX_FILE_SIZE / (1024 * 1024)}MB` }, { status: 413 });
    }

    // Save files to temporary storage
    const pdfPath = await saveFileToDisk(pdfFile, `pdf-${Date.now()}-${pdfFile.name}`);
    savedPaths.push(pdfPath);

    let thumbnailPath: string | null = null;
    if (thumbnailFile) {
      thumbnailPath = await saveFileToDisk(thumbnailFile, `thumb-${Date.now()}-${thumbnailFile.name}`);
      savedPaths.push(thumbnailPath);
    }

    // Convert files to buffers for Sanity upload
    const pdfBuffer = await fileToBuffer(pdfPath);
    const pdfAsset = await backendClient.assets.upload('file', pdfBuffer, {
      filename: pdfFile.name,
      contentType: pdfFile.type,
    });

    let thumbnailAsset = null;
    if (thumbnailPath) {
      const thumbnailBuffer = await fileToBuffer(thumbnailPath);
      thumbnailAsset = await backendClient.assets.upload('image', thumbnailBuffer, {
        filename: `${pdfFile.name}-thumbnail.png`,
        contentType: 'image/png',
      });
    }

    // Clean up temporary files after successful upload
    for (const path of savedPaths) {
      try {
        await unlink(path);
      } catch (cleanupError) {
        console.error('Error cleaning up temporary file:', path, cleanupError);
      }
    }

    return NextResponse.json({
      pdf: pdfAsset,
      thumbnail: thumbnailAsset,
    });
  } catch (error) {
    console.error('Upload error:', error);

    // Clean up any temporary files in case of error
    for (const path of savedPaths) {
      try {
        await unlink(path);
      } catch (cleanupError) {
        console.error('Error cleaning up temporary file:', path, cleanupError);
      }
    }

    return NextResponse.json({ error: 'Error processing upload' }, { status: 500 });
  }
}
