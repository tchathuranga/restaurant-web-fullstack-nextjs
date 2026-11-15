import { NextResponse } from 'next/server';
import { errorMessage } from '@/server/http';
import { prisma, withLegacyId } from '@/server/prisma';

export async function GET() {
  try {
    const galleryItems = await prisma.gallery.findMany({ orderBy: { createdAt: 'desc' } });
    return NextResponse.json(
      {
        success: true,
        data: galleryItems.map(withLegacyId),
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: errorMessage(error, 'Failed to fetch gallery items'),
      },
      { status: 500 }
    );
  }
}
