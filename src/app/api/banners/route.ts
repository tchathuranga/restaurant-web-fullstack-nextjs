import { NextResponse } from 'next/server';
import { errorMessage } from '@/server/http';
import { prisma } from '@/server/prisma';
import { BannerSettings } from '@/types/siteBanner';

export const dynamic = 'force-dynamic';

// GET banner images, subtitle links, titles and subtitles, each keyed by page,
// e.g. { images: { home: [...] }, links: { home: "/food-menu" }, titles: {...}, subtitles: {...} }
export async function GET() {
  try {
    const banners = await prisma.siteBanner.findMany();
    const data: BannerSettings = { images: {}, links: {}, titles: {}, subtitles: {} };
    for (const banner of banners) {
      data.images[banner.page] = banner.images as string[];
      data.links[banner.page] = banner.subtitleLink;
      data.titles[banner.page] = banner.title;
      data.subtitles[banner.page] = banner.subtitle;
    }
    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: errorMessage(error, 'Failed to fetch banners') },
      { status: 500 }
    );
  }
}
