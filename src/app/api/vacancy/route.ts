import { NextResponse } from 'next/server';
import { errorMessage } from '@/server/http';
import { prisma, withLegacyId } from '@/server/prisma';

export async function GET() {
  try {
    const vacancies = await prisma.vacancy.findMany({ orderBy: { createdAt: 'desc' } });

    return NextResponse.json(
      {
        success: true,
        data: vacancies.map(withLegacyId),
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: errorMessage(error, 'Failed to fetch vacancies'),
      },
      { status: 500 }
    );
  }
}
