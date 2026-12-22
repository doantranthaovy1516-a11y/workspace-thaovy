import { MessageCircle } from "lucide-react";
import { ScrollReveal } from "@/components/MotionPrimitives";
import { siteConfig } from "@/config/site";
import styles from "./BookingCta.module.css";

/** Khối mời đặt lịch dùng chung ở cuối các trang */
export function BookingCta({
  title = siteConfig.finalCta.title,
  description = siteConfig.finalCta.description,
  id,
}: {
  title?: string;
  description?: string;
  id?: string;
}) {
  return (
    <ScrollReveal className={styles.band}>
      <span className={`signature ${styles.name}`}>{siteConfig.brandName}</span>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.text}>{description}</p>
      <a
        href={siteConfig.contact.url}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.button}
        id={id}
      >
        <MessageCircle size={16} />
        {siteConfig.contact.label}
      </a>
    </ScrollReveal>
  );
}
