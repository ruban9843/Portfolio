import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';

const RESUME_FILE_PATH = path.join(
  process.cwd(),
  'public',
  'assets',
  'aistudio',
  'ruban_1__1__2_98fcac28.pdf'
);

export async function GET(request: NextRequest) {
  try {
    const pdfBuffer = await readFile(RESUME_FILE_PATH);
    const isDownload = request.nextUrl.searchParams.get('download') === '1';

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `${isDownload ? 'attachment' : 'inline'}; filename="Ruban_M_Resume.pdf"`,
        'Content-Length': String(pdfBuffer.byteLength),
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'Resume PDF could not be loaded.' },
      { status: 404 }
    );
  }
}
