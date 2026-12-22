export interface SocialChannel {
  id: string;
  name: string;
  handle: string;
  url: string;
  badge: string;
  description: string;
}

/** Một điểm nổi bật ngoại hình, kèm ảnh chứng minh */
export interface SignatureFeature {
  title: string;
  detail: string;
  image: string;
  alt: string;
}

export interface BookingStep {
  step: string;
  title: string;
  detail: string;
}

const portfolio = (key: number | string) => `/images/portfolio/img-${key}.jpg`;

export const siteConfig = {
  brandName: "Thảo Vy",
  fullName: "Đoàn Trần Thảo Vy",
  nickname: "Vy",
  // Logo 2 tầng trên thanh menu: "Mousey" viết tay bay phía trên, "Thảo Vy" bên dưới
  logo: { script: "Mousey", caption: "Thảo Vy" },
  tagline: "Mẫu ảnh tự do · Street style · Editorial · Áo dài",
  location: "TP. Hồ Chí Minh, Việt Nam",
  // Chưa có email công khai: khách liên hệ qua tin nhắn Instagram
  contact: {
    url: "https://ig.me/m/_mous.ey_hateu_",
    label: "Nhắn Instagram đặt lịch",
  },
  heroEyebrow: "Mẫu ảnh tự do · TP. Hồ Chí Minh",
  heroName: "Thảo Vy",
  heroHeadline: "Dáng cao, mắt to, tóc dài — đứng trước máy là có thần.",
  heroSummary:
    "Mình nhận chụp street style, editorial và áo dài – cổ phục cho nhiếp ảnh gia, local brand và studio. Lên ảnh toàn thân đẹp, giữ biểu cảm tự nhiên và tự đổi dáng theo nhịp máy — buổi chụp nhẹ nhàng mà ảnh vẫn ra chất.",
  heroTraits: ["Dáng cao", "Mắt to", "Mặt gọn", "Tóc dài"],
  signatureFeatures: [
    {
      title: "Dáng cao",
      detail:
        "Tỉ lệ cơ thể dài, lên ảnh toàn thân đẹp — trang phục lên form rõ, hợp lookbook, váy dài, áo dài.",
      image: portfolio(3879),
      alt: "Thảo Vy mặc đầm corset đen dài, đứng toàn thân trên lối đá giữa vườn",
    },
    {
      title: "Đôi mắt to",
      detail:
        "Ánh mắt to và có hồn, giữ được cảm xúc ở ảnh cận mặt — hợp beauty, phụ kiện, chân dung.",
      image: portfolio(5510),
      alt: "Cận mặt Thảo Vy với đôi mắt to bên vành nón lá",
    },
    {
      title: "Khuôn mặt gọn",
      detail:
        "Đường nét gọn gàng — chính diện hay góc nghiêng đều lên hình rõ nét, ít kén góc máy.",
      image: portfolio(3489),
      alt: "Chân dung Thảo Vy mặc áo dài tím, khuôn mặt nhìn thẳng ống kính",
    },
    {
      title: "Tóc dài",
      detail:
        "Tóc dài tự nhiên: xõa, tết, búi hay để gió thổi — đổi kiểu là đổi luôn tinh thần bộ ảnh.",
      image: portfolio(3648),
      alt: "Thảo Vy quay lưng bên lan can, mái tóc dài xõa qua vai",
    },
  ] satisfies SignatureFeature[],
  modelFacts: [
    { label: "Khu vực", value: "TP. Hồ Chí Minh" },
    { label: "Concept mạnh", value: "Street style · Editorial · Áo dài" },
    { label: "Nổi bật", value: "Dáng cao · Mắt to · Tóc dài" },
    { label: "Trạng thái", value: "Đang nhận lịch chụp" },
  ],
  /**
   * Thông số người mẫu — khách booking thường hỏi đầu tiên. Điền khi có số đo chính xác,
   * ví dụ { label: "Chiều cao", value: "1m70" }. Để trống thì trang không hiện khối này.
   */
  modelStats: [] as { label: string; value: string }[],
  personalTraits: [
    "Tự nhiên trước máy",
    "Vui vẻ, dễ làm việc",
    "Thẳng thắn",
    "Sáng tạo",
    "Phóng khoáng",
  ],
  aboutBio: [
    "Mình là Thảo Vy — mẫu ảnh tự do tại TP. Hồ Chí Minh. Điểm mình tự tin nhất là dáng cao, đôi mắt to, khuôn mặt gọn và mái tóc dài: lên ảnh toàn thân thì ra dáng, chụp cận mặt thì vẫn có hồn.",
    "Trước ống kính mình tự nhiên và chủ động — tự chuyển dáng, đổi biểu cảm theo nhịp bấm máy thay vì giữ một kiểu an toàn. Mình thích góp ý về concept, outfit, góc máy, và cũng lắng nghe để cả ekip ra được khung hình ưng ý nhất.",
    "Mình hợp nhất với street style, editorial và áo dài – cổ phục. Nếu bạn là nhiếp ảnh gia cần mẫu cho series mới, local brand cần lookbook hay studio cần ảnh mẫu — nhắn mình qua Instagram nhé.",
  ],
  collaborations: [
    {
      title: "Nhiếp ảnh gia",
      description:
        "Series cá nhân, test shoot, concept street style hoặc editorial. Mình có thể cùng lên moodboard và outfit trước buổi chụp.",
    },
    {
      title: "Local brand & shop thời trang",
      description:
        "Lookbook, ảnh sản phẩm, nội dung mạng xã hội. Dáng cao giúp trang phục lên form rõ, nhất là váy dài và đồ ôm dáng.",
    },
    {
      title: "Studio áo dài · cổ phục · kỷ yếu",
      description:
        "Ảnh mẫu giới thiệu dịch vụ, bộ sưu tập áo dài, yếm, khăn vấn. Tóc dài dễ tạo kiểu tết, búi, vấn.",
    },
  ],
  bookingSteps: [
    {
      step: "01",
      title: "Nhắn Instagram",
      detail:
        "Gửi mình concept hoặc moodboard, ngày giờ, địa điểm và mục đích dùng ảnh (cá nhân, lookbook, quảng cáo).",
    },
    {
      step: "02",
      title: "Chốt chi tiết",
      detail:
        "Cùng thống nhất trang phục, makeup – tóc, thời lượng và chi phí trước ngày chụp để không phát sinh.",
    },
    {
      step: "03",
      title: "Lên hình",
      detail:
        "Ngày chụp mình chủ động đổi dáng, đổi biểu cảm theo nhịp máy; cần chỉnh gì cứ nói thẳng, mình chỉnh ngay.",
    },
  ] satisfies BookingStep[],
  finalCta: {
    title: "Đang tìm mẫu cho buổi chụp sắp tới?",
    description:
      "Gửi mình concept và ngày dự kiến qua Instagram — mình sẽ trả lời để cùng chốt lịch.",
  },
  navLinks: [
    { label: "Trang chủ", href: "/" },
    { label: "Nổi bật", href: "/#highlights" },
    { label: "Concept", href: "/gallery" },
    { label: "Về mình", href: "/about" },
    { label: "Đặt lịch", href: "/#booking" },
  ],
  socials: [
    {
      id: "instagram",
      name: "Instagram",
      handle: "@_mous.ey_hateu_",
      url: "https://www.instagram.com/_mous.ey_hateu_/",
      badge: "Ảnh & tin nhắn",
      description: "Ảnh mới của mình và cách nhanh nhất để nhắn tin trao đổi lịch chụp.",
    },
    {
      id: "facebook",
      name: "Facebook",
      handle: "oantranthaovy.2024",
      url: "https://www.facebook.com/oantranthaovy.2024/",
      badge: "Kết nối",
      description: "Trang cá nhân Facebook của mình — kết bạn hoặc nhắn tin qua Messenger.",
    },
    {
      id: "tiktok",
      name: "TikTok",
      handle: "@chuot_chutchit165",
      url: "https://www.tiktok.com/@chuot_chutchit165",
      badge: "Video ngắn",
      description: "Những video ngắn của mình trên TikTok.",
    },
  ] satisfies SocialChannel[],
};
