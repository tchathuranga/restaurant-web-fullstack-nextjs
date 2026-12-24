"use client";

import { ComponentProps, useEffect, useState } from "react";
import Banner from "@/components/common/Banner";
import { getBanners } from "@/services/siteService";

type ManagedBannerProps = Omit<ComponentProps<typeof Banner>, "sliderImages"> & {
  /** Page key the images and texts are saved under in the dashboard */
  page: string;
  /** Home slider images used before any are saved in the dashboard */
  sliderImages?: string[];
  /** Keep the title passed in (e.g. a job's title) instead of the one saved in the dashboard */
  keepTitle?: boolean;
};

interface SavedText {
  title: string;
  subtitle: string;
  subtitleLink: string;
}

// Banner whose images, title, subtitle and subtitle link come from the dashboard. The images and texts passed in
// are the fallback when nothing is saved; the subtitle shows (as a button) only when the dashboard has a link for it.
const ManagedBanner = ({ page, singleImage, sliderImages, content, keepTitle, ...rest }: ManagedBannerProps) => {
  const fallback = singleImage ? [singleImage] : sliderImages || [];
  const [images, setImages] = useState<string[] | null>(null);
  const [saved, setSaved] = useState<SavedText>({ title: "", subtitle: "", subtitleLink: "" });

  useEffect(() => {
    let cancelled = false;
    getBanners().then((result) => {
      if (cancelled) return;
      const data = result.success ? result.data : undefined;
      const savedImages = data?.images[page];
      setImages(savedImages && savedImages.length > 0 ? savedImages : fallback);
      setSaved({
        title: data?.titles?.[page] || "",
        subtitle: data?.subtitles?.[page] || "",
        subtitleLink: data?.links?.[page] || "",
      });
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  if (images === null) {
    // Reserve the space so the page doesn't jump when the images arrive
    return <div className="min-h-[60vh] w-full bg-parchment" />;
  }

  return (
    <Banner
      {...rest}
      content={
        content && {
          ...content,
          title: (!keepTitle && saved.title) || content.title,
          subtitle: saved.subtitle || content.subtitle,
          subtitleLink: saved.subtitleLink,
        }
      }
      sliderImages={images}
    />
  );
};

export default ManagedBanner;
