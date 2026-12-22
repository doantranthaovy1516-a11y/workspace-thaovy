import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Camera, MapPin } from "lucide-react";
import { BookingCta } from "@/components/BookingCta";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { type PhotoAlbum, photoAlbums } from "@/data/albums";
import styles from "./gallery.module.css";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Portfolio mẫu ảnh Thảo Vy — dáng cao, mắt to, tóc dài: street style, editorial, áo dài – cổ phục.",
};

/** 2–3 ảnh xem trước cho mỗi concept: ảnh bìa trước, rồi các ảnh khác trong bộ. */
function previewPhotos(album: PhotoAlbum) {
  const cover = album.photos.find((photo) => photo.src === album.coverImage);
  const rest = album.photos.filter((photo) => photo.src !== album.coverImage);
  return (cover ? [cover, ...rest] : rest).slice(0, 3);
}

export default function GalleryPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <ScrollReveal className={styles.header}>
          <span className="eyebrow">Portfolio · {photoAlbums.length} concept</span>
          <h1 className={styles.title}>Concept đã chụp</h1>
          <p className={styles.lead}>
            Mỗi concept chọn 2–3 khung hình rõ dáng, rõ trang phục và rõ tinh thần bộ ảnh — từ
            street style, editorial đến áo dài – cổ phục. Nhấn vào từng concept để xem ảnh lớn.
          </p>
        </ScrollReveal>

        <StaggerGroup className={styles.albumList} stagger={0.12}>
          {photoAlbums.map((album) => (
            <StaggerItem key={album.slug}>
              <Link href={`/gallery/${album.slug}`} className={styles.albumRow}>
                <div className={styles.collage} data-count={previewPhotos(album).length}>
                  {previewPhotos(album).map((photo, index) => (
                    <div key={photo.id} className={styles.collageCell}>
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes={
                          index === 0
                            ? "(max-width: 820px) 60vw, 33vw"
                            : "(max-width: 820px) 40vw, 22vw"
                        }
                        className={styles.coverImage}
                      />
                    </div>
                  ))}
                </div>

                <div className={styles.info}>
                  <span className={styles.year}>{album.concept}</span>
                  <h2 className={styles.albumTitle}>{album.title}</h2>
                  <p className={styles.story}>{album.story}</p>
                  <div className={styles.meta}>
                    <span>
                      <MapPin size={14} />
                      {album.setting}
                    </span>
                    <span>
                      <Camera size={14} />
                      {album.mood}
                    </span>
                    <span>{album.photos.length} ảnh</span>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className={styles.ctaWrap}>
          <BookingCta
            id="gallery-cta"
            title="Thích concept nào? Mình chụp cùng nhé"
            description="Gửi mình concept bạn muốn (hoặc concept tương tự ở đây), ngày dự kiến và địa điểm qua Instagram — mình sẽ trả lời để cùng chốt lịch."
          />
        </div>
      </div>
    </div>
  );
}
