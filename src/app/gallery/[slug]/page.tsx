import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Camera, MapPin } from "lucide-react";
import { BookingCta } from "@/components/BookingCta";
import { PhotoLightbox } from "@/components/PhotoLightbox";
import { getAlbumBySlug, photoAlbums } from "@/data/albums";
import styles from "../gallery.module.css";

interface AlbumDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return photoAlbums.map((album) => ({ slug: album.slug }));
}

export async function generateMetadata({ params }: AlbumDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const album = getAlbumBySlug(slug);
  if (!album) {
    return { title: "Không tìm thấy bộ ảnh" };
  }
  return {
    title: album.title,
    description: album.subtitle,
  };
}

export default async function AlbumDetailPage({ params }: AlbumDetailProps) {
  const { slug } = await params;
  const album = getAlbumBySlug(slug);

  if (!album) {
    notFound();
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <Link href="/gallery" className={styles.backLink}>
          <ArrowLeft size={16} />
          Xem tất cả concept
        </Link>

        <header className={styles.albumDetailHeader}>
          <span className="eyebrow">Concept · {album.concept}</span>
          <h1 className={styles.title}>{album.title}</h1>
          <p className={styles.lead}>{album.story}</p>
          <div className={styles.meta}>
            <span>
              <MapPin size={14} />
              {album.setting}
            </span>
            <span>
              <Camera size={14} />
              {album.mood}
            </span>
          </div>
        </header>

        <PhotoLightbox photos={album.photos} />

        <div className={styles.ctaWrap}>
          <BookingCta
            id="album-cta"
            title={`Muốn chụp concept kiểu “${album.title}”?`}
            description="Gửi mình moodboard, ngày dự kiến và địa điểm qua Instagram — mình sẽ trả lời để cùng chốt lịch."
          />
        </div>
      </div>
    </div>
  );
}
