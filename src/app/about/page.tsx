import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { siteConfig } from "@/config/site";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "Về mình",
  description: `${siteConfig.fullName} — mẫu ảnh tự do tại TP. Hồ Chí Minh: dáng cao, mắt to, tóc dài. Street style, editorial, áo dài – cổ phục.`,
};

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <ScrollReveal>
          <section className={styles.introGrid}>
            <div className={styles.portraitCard}>
              <div className={styles.portraitWrap}>
                <Image
                  src="/images/portfolio/img-2517.jpg"
                  alt={`Chân dung ${siteConfig.fullName}: đôi mắt to, khuôn mặt gọn, mái tóc dài xõa qua vai`}
                  fill
                  priority
                  sizes="(max-width: 820px) 100vw, 40vw"
                  className={styles.portrait}
                />
              </div>
              <p className={`handwritten ${styles.portraitCaption}`}>
                <span className={`signature ${styles.captionName}`}>{siteConfig.brandName}</span> ·{" "}
                {siteConfig.location}
              </p>
            </div>

            <div className={styles.copy}>
              <span className="eyebrow">Mẫu ảnh tự do</span>
              <h1 className={styles.title}>{siteConfig.fullName}</h1>
              <p className={styles.subtitle}>{siteConfig.tagline}</p>
              <ul className={styles.traitList}>
                {siteConfig.heroTraits.map((trait) => (
                  <li key={trait}>{trait}</li>
                ))}
              </ul>

              <div className={styles.bio}>
                {siteConfig.aboutBio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className={styles.ctaRow}>
                <a
                  href={siteConfig.contact.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle size={16} />
                  Đặt lịch chụp
                </a>
              </div>
            </div>
          </section>
        </ScrollReveal>

        <section className={styles.section}>
          <ScrollReveal>
            <span className="eyebrow">Hợp tác</span>
            <h2 className={styles.sectionTitle}>Mình phù hợp cho</h2>
          </ScrollReveal>

          <StaggerGroup className={styles.collabGrid}>
            {siteConfig.collaborations.map((item) => (
              <StaggerItem key={item.title}>
                <div className={styles.collabCard}>
                  <h3 className={styles.collabTitle}>{item.title}</h3>
                  <p className={styles.collabDesc}>{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        <section className={styles.section}>
          <ScrollReveal>
            <span className="eyebrow">Mạng xã hội chính thức</span>
            <h2 className={styles.sectionTitle}>Tìm thấy mình ở đây</h2>
          </ScrollReveal>

          <StaggerGroup className={styles.socialList}>
            {siteConfig.socials.map((social) => (
              <StaggerItem key={social.id}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialRow}
                >
                  <div>
                    <h3 className={styles.socialName}>{social.name}</h3>
                    <p className={styles.socialDesc}>{social.description}</p>
                  </div>
                  <span className={styles.socialHandle}>
                    {social.handle}
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>
      </div>
    </div>
  );
}
