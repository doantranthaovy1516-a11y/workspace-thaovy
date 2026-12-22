import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { BookingCta } from "@/components/BookingCta";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { siteConfig } from "@/config/site";
import { photoAlbums } from "@/data/albums";
import styles from "./page.module.css";

/**
 * Bố cục phần đầu trang (đã thử 3 phương án, xem báo cáo):
 *  - "split":    chữ bên trái, ảnh toàn thân cao bên phải + ảnh cận mắt chồng lên
 *  - "triptych": chữ bên trái, ba ảnh dọc (dáng · mắt · tóc) bên phải
 *  - "cover":    ảnh toàn thân phủ nền, chữ đặt trên ảnh
 */
const HERO_VARIANT: "split" | "triptych" | "cover" = "split";

const HERO_MAIN = {
  src: "/images/portfolio/img-8267.jpg",
  alt: "Thảo Vy mặc corset nâu, chân váy xếp ly và bốt trắng, đứng toàn thân giữa bãi cỏ, tóc dài xõa",
};
const HERO_EYES = {
  src: "/images/portfolio/img-5497.jpg",
  alt: "Cận mặt Thảo Vy nhìn thẳng ống kính, đôi mắt to bên chiếc quạt ren",
};
const HERO_HAIR = {
  src: "/images/portfolio/img-2517.jpg",
  alt: "Chân dung Thảo Vy với mái tóc dài xõa qua vai giữa khu vườn",
};
const ABOUT_PHOTO = {
  src: "/images/portfolio/img-3650.jpg",
  alt: "Thảo Vy mặc đầm halter nâu bên lan can ban công, tóc dài, ngoái nhìn qua vai",
};

function HeroCopy({ onImage = false }: { onImage?: boolean }) {
  return (
    <div className={`${styles.heroCopy} ${onImage ? styles.heroCopyOnImage : ""}`}>
      <span className="eyebrow">{siteConfig.heroEyebrow}</span>
      <h1 className={styles.heroTitle}>
        <span className={`signature ${styles.heroName}`}>{siteConfig.heroName}</span>
        <span className={styles.heroHeadline}>{siteConfig.heroHeadline}</span>
      </h1>
      <p className={styles.heroSummary}>{siteConfig.heroSummary}</p>

      <ul className={styles.traitList} aria-label="Điểm nổi bật">
        {siteConfig.heroTraits.map((trait) => (
          <li key={trait} className={styles.traitChip}>
            {trait}
          </li>
        ))}
      </ul>

      <div className={styles.heroActions}>
        <a
          href={siteConfig.contact.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          id="hero-cta-book"
        >
          <MessageCircle size={16} />
          Đặt lịch chụp
        </a>
        <Link href="/gallery" className="btn-secondary" id="hero-cta-gallery">
          Xem portfolio
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}

function HeroSplit() {
  return (
    <div className={`container ${styles.heroGrid}`}>
      <ScrollReveal distance={20}>
        <HeroCopy />
      </ScrollReveal>
      <ScrollReveal className={styles.heroVisual} delay={0.1} distance={28}>
        <figure className={styles.heroMain}>
          <Image
            src={HERO_MAIN.src}
            alt={HERO_MAIN.alt}
            fill
            priority
            sizes="(max-width: 900px) 92vw, 42vw"
            className={styles.cover}
            style={{ objectPosition: "center 30%" }}
          />
          <figcaption className={styles.photoTag}>Dáng cao · Tóc dài</figcaption>
        </figure>
        <figure className={styles.heroInset}>
          <Image
            src={HERO_EYES.src}
            alt={HERO_EYES.alt}
            fill
            sizes="200px"
            className={styles.cover}
            style={{ objectPosition: "center 38%" }}
          />
          <figcaption className={styles.insetTag}>Mắt to</figcaption>
        </figure>
      </ScrollReveal>
    </div>
  );
}

function HeroTriptych() {
  const panels = [
    { ...HERO_MAIN, tag: "Dáng cao", position: "center 30%" },
    { ...HERO_EYES, tag: "Mắt to", position: "center 38%" },
    { ...HERO_HAIR, tag: "Tóc dài", position: "center 30%" },
  ];
  return (
    <div className={`container ${styles.heroGrid}`}>
      <ScrollReveal distance={20}>
        <HeroCopy />
      </ScrollReveal>
      <ScrollReveal className={styles.triptych} delay={0.1} distance={28}>
        {panels.map((panel, index) => (
          <figure key={panel.src} className={styles.triptychPanel}>
            <Image
              src={panel.src}
              alt={panel.alt}
              fill
              priority={index === 0}
              sizes="(max-width: 900px) 31vw, 15vw"
              className={styles.cover}
              style={{ objectPosition: panel.position }}
            />
            <figcaption className={styles.photoTag}>{panel.tag}</figcaption>
          </figure>
        ))}
      </ScrollReveal>
    </div>
  );
}

function HeroCover() {
  return (
    <div className={styles.heroCover}>
      <Image
        src={HERO_MAIN.src}
        alt={HERO_MAIN.alt}
        fill
        priority
        sizes="100vw"
        className={styles.cover}
        style={{ objectPosition: "center 30%" }}
      />
      <div className={styles.heroCoverShade} aria-hidden="true" />
      <div className={`container ${styles.heroCoverInner}`}>
        <ScrollReveal distance={20}>
          <HeroCopy onImage />
        </ScrollReveal>
      </div>
    </div>
  );
}

export default function HomePage() {
  const featuredAlbums = photoAlbums.slice(0, 6);

  return (
    <>
      <section className={HERO_VARIANT === "cover" ? styles.heroFlush : styles.hero}>
        {HERO_VARIANT === "split" && <HeroSplit />}
        {HERO_VARIANT === "triptych" && <HeroTriptych />}
        {HERO_VARIANT === "cover" && <HeroCover />}
      </section>

      {/* Điểm nổi bật: mỗi đặc điểm đi kèm một tấm ảnh chứng minh */}
      <section id="highlights" className={styles.section}>
        <div className="container">
          <ScrollReveal className={styles.sectionHeader}>
            <span className="eyebrow">Điểm nổi bật</span>
            <h2 className={styles.sectionTitle}>Bốn điều khiến khung hình của mình có điểm nhấn</h2>
            <p className={styles.sectionLead}>
              Khách tìm mẫu thường cần biết ngay: lên toàn thân có đẹp không, cận mặt có hồn không.
              Đây là câu trả lời bằng ảnh.
            </p>
          </ScrollReveal>

          <StaggerGroup className={styles.featureGrid}>
            {siteConfig.signatureFeatures.map((feature, index) => (
              <StaggerItem key={feature.title}>
                <article className={styles.featureCard}>
                  <div className={styles.featurePhoto}>
                    <Image
                      src={feature.image}
                      alt={feature.alt}
                      fill
                      sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 260px"
                      className={styles.cover}
                    />
                    <span className={styles.featureIndex}>0{index + 1}</span>
                  </div>
                  <h3 className={styles.featureTitle}>{feature.title}</h3>
                  <p className={styles.featureDetail}>{feature.detail}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Concept tiêu biểu */}
      <section id="concepts" className={styles.section}>
        <div className="container">
          <ScrollReveal className={styles.sectionHeaderRow}>
            <div>
              <span className="eyebrow">Portfolio</span>
              <h2 className={styles.sectionTitle}>Concept đã chụp</h2>
              <p className={styles.sectionLead}>
                {photoAlbums.length} concept, mỗi concept chọn 2–3 khung hình rõ dáng, rõ trang phục
                và rõ tinh thần bộ ảnh.
              </p>
            </div>
            <Link href="/gallery" className={styles.sectionLink}>
              Xem đủ {photoAlbums.length} concept
              <ArrowRight size={15} />
            </Link>
          </ScrollReveal>

          <StaggerGroup className={styles.conceptGrid}>
            {featuredAlbums.map((album) => (
              <StaggerItem key={album.slug}>
                <Link href={`/gallery/${album.slug}`} className={styles.conceptCard}>
                  <div className={styles.conceptPhoto}>
                    <Image
                      src={album.coverImage}
                      alt={album.title}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 340px"
                      className={styles.cover}
                    />
                  </div>
                  <div className={styles.conceptBody}>
                    <span className={styles.conceptMeta}>
                      {album.concept} · {album.photos.length} ảnh
                    </span>
                    <h3 className={styles.conceptTitle}>{album.title}</h3>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Giới thiệu ngắn */}
      <section id="about" className={styles.section}>
        <div className="container">
          <ScrollReveal className={styles.aboutCard}>
            <div className={styles.aboutPhoto}>
              <Image
                src={ABOUT_PHOTO.src}
                alt={ABOUT_PHOTO.alt}
                fill
                sizes="(max-width: 900px) 92vw, 380px"
                className={styles.cover}
              />
            </div>
            <div className={styles.aboutCopy}>
              <span className="eyebrow">Về mình</span>
              <h2 className={styles.sectionTitle}>
                Chào bạn, mình là <span className="signature">{siteConfig.brandName}</span>
              </h2>
              {siteConfig.aboutBio.slice(0, 2).map((text) => (
                <p key={text} className={styles.aboutText}>
                  {text}
                </p>
              ))}

              <dl className={styles.factGrid}>
                {[...siteConfig.modelStats, ...siteConfig.modelFacts].map((fact) => (
                  <div key={fact.label} className={styles.factItem}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <ul className={styles.personalityList}>
                {siteConfig.personalTraits.map((trait) => (
                  <li key={trait}>{trait}</li>
                ))}
              </ul>

              <Link href="/about" className={styles.sectionLink}>
                Đọc thêm về mình
                <ArrowRight size={15} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Đặt lịch */}
      <section id="booking" className={styles.section}>
        <div className="container">
          <ScrollReveal className={styles.sectionHeader}>
            <span className="eyebrow">Hợp tác</span>
            <h2 className={styles.sectionTitle}>Mình phù hợp cho</h2>
          </ScrollReveal>

          <StaggerGroup className={styles.collabGrid}>
            {siteConfig.collaborations.map((item) => (
              <StaggerItem key={item.title}>
                <article className={styles.collabCard}>
                  <h3 className={styles.collabTitle}>{item.title}</h3>
                  <p className={styles.collabText}>{item.description}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <ScrollReveal className={styles.stepsWrap}>
            <h3 className={styles.stepsTitle}>Đặt lịch trong 3 bước</h3>
            <ol className={styles.stepList}>
              {siteConfig.bookingSteps.map((step) => (
                <li key={step.step} className={styles.stepItem}>
                  <span className={styles.stepNumber}>{step.step}</span>
                  <div>
                    <h4 className={styles.stepName}>{step.title}</h4>
                    <p className={styles.stepText}>{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a
              href={siteConfig.contact.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              id="booking-cta"
            >
              <MessageCircle size={16} />
              {siteConfig.contact.label}
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* Mạng xã hội */}
      <section id="social" className={styles.section}>
        <div className="container">
          <ScrollReveal className={styles.sectionHeader}>
            <span className="eyebrow">Mạng xã hội</span>
            <h2 className={styles.sectionTitle}>Xem thêm ảnh mới của mình</h2>
          </ScrollReveal>
          <StaggerGroup className={styles.socialGrid}>
            {siteConfig.socials.map((social) => (
              <StaggerItem key={social.id}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialCard}
                >
                  <span className={styles.socialName}>{social.name}</span>
                  <span className={styles.socialHandle}>{social.handle}</span>
                  <span className={styles.socialDesc}>{social.description}</span>
                  <ArrowUpRight size={16} className={styles.socialArrow} />
                </a>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Lời mời cuối trang */}
      <section className={styles.section}>
        <div className="container">
          <BookingCta id="final-cta" />
        </div>
      </section>
    </>
  );
}
