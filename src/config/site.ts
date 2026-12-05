export interface SocialChannel {
  id: string;
  name: string;
  handle: string;
  url: string;
  badge: string;
  description: string;
}

export interface StylePillar {
  number: string;
  title: string;
  caption: string;
  description: string;
}

export interface RoadmapGoal {
  step: string;
  title: string;
  detail: string;
}

export const siteConfig = {
  brandName: "Thảo Vy",
  fullName: "Đoàn Trần Thảo Vy",
  nickname: "Vy",
  tagline: "Mẫu ảnh tự do · Street style & Editorial",
  location: "TP. Hồ Chí Minh, Việt Nam",
  email: "hello@thaovy.studio",
  heroGreeting: "xin chào, mình là",
  heroName: "Thảo Vy",
  heroHeadline: "cá tính ngoài phố, sang trọng trong khung hình.",
  heroSummary:
    "Mình là mẫu ảnh tự do tại TP. Hồ Chí Minh, hợp nhất với street style và editorial. Tự nhiên trước máy, vui vẻ khi làm việc cùng ekip — đang nhận lịch chụp với nhiếp ảnh gia, local brand và studio.",
  quickFacts: [
    { label: "Đang sống tại", value: "TP. Hồ Chí Minh" },
    { label: "Công việc", value: "Mẫu ảnh tự do (freelance)" },
    { label: "Concept hợp nhất", value: "Street style · Editorial" },
    { label: "Trạng thái", value: "Đang nhận lịch chụp" },
  ],
  personalTraits: [
    "Phóng khoáng",
    "Thích là làm",
    "Sáng tạo",
    "Thẳng thắn",
    "Tự nhiên trước máy",
    "Dễ làm việc cùng",
  ],
  aboutBio: [
    "Chào bạn, mình là Thảo Vy — mẫu ảnh tự do tại TP. Hồ Chí Minh. Mình sống khá phóng khoáng, thích là làm, nên khi đứng trước ống kính mình luôn sẵn sàng thử dáng mới, biểu cảm mới thay vì chỉ giữ một kiểu an toàn.",
    "Mình hay có ý tưởng và quen nói thẳng điều mình nghĩ, nên trong buổi chụp mình thích góp ý concept, outfit hay góc máy — đồng thời cũng lắng nghe để cả ekip cùng ra được khung hình ưng ý nhất. Mình vừa cần khoảng riêng, vừa thích gặp gỡ, nên làm việc với ekip mới cũng không ngại.",
    "Nếu bạn là nhiếp ảnh gia đang tìm mẫu cho series mới, một local brand cần lookbook, hay studio cần mẫu cho concept áo dài, kỷ yếu — cứ nhắn mình nhé.",
  ],
  vision: {
    eyebrow: "Mong muốn cá nhân",
    handwritten: "my little dream",
    title: "Mỗi buổi chụp là một lần thử phiên bản mới của chính mình",
    description:
      "Mình muốn xây một portfolio đa dạng nhưng vẫn rõ chất riêng: phóng khoáng, có chính kiến và không ngại thử. Điều mình mong nhất là ekip rời buổi chụp với những khung hình ưng ý và cảm giác làm việc thật thoải mái.",
    quote: "Thích là làm — rồi cùng nhau làm cho thật đẹp.",
  },
  direction: {
    eyebrow: "Định hướng phát triển",
    handwritten: "growing forward",
    title: "Từng bước làm dày portfolio và mở rộng hợp tác",
    goals: [
      {
        step: "01",
        title: "Mở rộng portfolio street style & editorial",
        detail:
          "Thử thêm nhiều bối cảnh phố, ánh sáng studio và kiểu styling khác nhau để bộ ảnh ngày càng đa dạng.",
      },
      {
        step: "02",
        title: "Đồng hành cùng nhiếp ảnh gia & local brand",
        detail:
          "Nhận chụp series cá nhân cùng nhiếp ảnh gia và lookbook cho các thương hiệu thời trang trẻ.",
      },
      {
        step: "03",
        title: "Hợp tác với studio áo dài & kỷ yếu",
        detail:
          "Làm mẫu cho các concept áo dài, cổ phục và kỷ yếu, mang chút cá tính riêng vào nét truyền thống.",
      },
    ] satisfies RoadmapGoal[],
  },
  personalStyle: {
    eyebrow: "Phong cách của bản thân",
    handwritten: "my aesthetic & vibe",
    title: "Cá tính ngoài phố, sang trọng trong khung hình",
    description:
      "Hai concept mình hợp nhất là street style tự do và editorial chỉn chu. Bảng màu nhận diện vẫn là kem ấm, hồng phấn và đỏ cherry — mềm mại nhưng luôn có điểm nhấn.",
    palette: [
      { name: "Kem ấm", hex: "#F6EFE7" },
      { name: "Hồng phấn", hex: "#F7D6DF" },
      { name: "Hồng bụi", hex: "#C67085" },
      { name: "Đỏ Cherry", hex: "#841821" },
      { name: "Cát dịu", hex: "#E6DAC8" },
    ],
    pillars: [
      {
        number: "01",
        title: "Street style cá tính",
        caption: "Free & Bold",
        description:
          "Outfit mạnh, dáng tự do, năng lượng phóng khoáng giữa phố — không gò bó trong một kiểu pose.",
      },
      {
        number: "02",
        title: "Editorial sang trọng",
        caption: "Editorial Mood",
        description:
          "Tone màu đậm, ánh sáng có chủ đích, thần thái chỉn chu như một trang tạp chí.",
      },
      {
        number: "03",
        title: "Tự nhiên trước máy",
        caption: "Natural on Camera",
        description:
          "Không cần hướng dẫn quá nhiều — mình tự chuyển dáng, đổi biểu cảm theo nhịp bấm máy.",
      },
      {
        number: "04",
        title: "Vui vẻ & thẳng thắn",
        caption: "Easy to Work With",
        description:
          "Không khí buổi chụp thoải mái; có ý tưởng là mình góp, cần chỉnh là mình nói rõ để cả ekip đỡ mất thời gian.",
      },
    ] satisfies StylePillar[],
  },
  collaborations: [
    {
      title: "Mẫu cho nhiếp ảnh gia",
      description:
        "Chụp series cá nhân theo concept street style hoặc editorial; sẵn sàng cùng lên ý tưởng trước buổi chụp.",
    },
    {
      title: "Lookbook cho shop & local brand",
      description:
        "Làm mẫu trang phục, phụ kiện cho bộ sưu tập mới, ảnh sản phẩm và nội dung mạng xã hội.",
    },
    {
      title: "Studio áo dài & kỷ yếu",
      description:
        "Làm mẫu cho concept áo dài, cổ phục, kỷ yếu và ảnh mẫu để studio giới thiệu dịch vụ.",
    },
  ],
  navLinks: [
    { label: "Trang chủ", href: "/" },
    { label: "Về mình", href: "/#about" },
    { label: "Phong cách", href: "/#style" },
    { label: "Bộ ảnh", href: "/gallery" },
    { label: "Blog", href: "/blog" },
    { label: "Social", href: "/#social" },
  ],
  socials: [
    {
      id: "instagram",
      name: "Instagram",
      handle: "@thaovy.visuals",
      url: "https://instagram.com",
      badge: "Daily Visuals",
      description: "Ảnh phim hằng ngày, outfit nhẹ nhàng, góc nhỏ đời sống và stories hậu trường.",
    },
    {
      id: "tiktok",
      name: "TikTok",
      handle: "@thaovy.journal",
      url: "https://tiktok.com",
      badge: "Short Clips",
      description: "Video ngắn về chụp ảnh, slow living, góc làm việc và những chuyến đi ngắn.",
    },
    {
      id: "youtube",
      name: "YouTube",
      handle: "Thảo Vy Studio",
      url: "https://youtube.com",
      badge: "Vlogs",
      description: "Vlog đời sống dịu nhẹ, chia sẻ máy ảnh phim và hành trình phát triển bản thân.",
    },
    {
      id: "facebook",
      name: "Facebook",
      handle: "Thảo Vy — Visual Notes",
      url: "https://facebook.com",
      badge: "Community",
      description: "Cập nhật bộ ảnh mới, chia sẻ tâm sự đời sống và kết nối bạn bè.",
    },
    {
      id: "threads",
      name: "Threads",
      handle: "@thaovy.visuals",
      url: "https://threads.net",
      badge: "Quick Notes",
      description: "Những ghi chú ngắn, trích dẫn nhỏ và cảm hứng mỗi ngày.",
    },
  ] satisfies SocialChannel[],
};
