import { NextResponse } from 'next/server';
import { errorMessage } from '@/server/http';
import { prisma, withLegacyId } from '@/server/prisma';

// GET all news
export async function GET() {
  try {
    const news = await prisma.news.findMany({ orderBy: { createdAt: 'desc' } });

    return NextResponse.json(
      {
        success: true,
        data: news.map(withLegacyId),
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: errorMessage(error, 'Failed to fetch news'),
      },
      { status: 500 }
    );
  }
}
