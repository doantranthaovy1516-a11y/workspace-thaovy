import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Camera, MapPin } from "lucide-react";
import { CuteBow, ScrollReveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { photoAlbums } from "@/data/albums";
import styles from "./gallery.module.css";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Portfolio mẫu ảnh của Thảo Vy: editorial, áo dài – cổ phục và lifestyle ngoài trời.",
};

export default function GalleryPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <ScrollReveal className={styles.header}>
          <CuteBow className={styles.bow} />
          <span className="eyebrow">Model Portfolio</span>
          <h1 className={styles.title}>Các bộ ảnh của mình</h1>
          <p className={styles.lead}>
            Mỗi album là một concept mình từng làm mẫu — từ editorial tông trầm, áo dài – cổ phục
            đến lifestyle ngoài trời. Nhấn vào từng album để xem trọn bộ ảnh.
          </p>
        </ScrollReveal>

        <StaggerGroup className={styles.albumList} stagger={0.12}>
          {photoAlbums.map((album) => (
            <StaggerItem key={album.slug}>
              <Link href={`/gallery/${album.slug}`} className={styles.albumRow}>
                <div className={styles.coverWrap}>
                  <span className={styles.washiTape} aria-hidden="true" />
                  <Image
                    src={album.coverImage}
                    alt={album.title}
                    fill
                    sizes="(max-width: 820px) 100vw, 55vw"
                    className={styles.coverImage}
                  />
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
                    <span>{album.photos.length} khung hình</span>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </div>
  );
}
