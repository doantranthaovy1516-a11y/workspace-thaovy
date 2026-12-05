export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspect: "portrait" | "landscape";
  /** Nhãn ngắn hiển thị dưới ảnh, ví dụ concept hoặc trang phục */
  tag: string;
}

export interface PhotoAlbum {
  slug: string;
  title: string;
  subtitle: string;
  /** Nhóm concept, ví dụ "Editorial" */
  concept: string;
  /** Bối cảnh chụp (mô tả chung, không ghi địa chỉ cụ thể) */
  setting: string;
  /** Tông / phong cách chủ đạo của bộ ảnh */
  mood: string;
  coverImage: string;
  story: string;
  photos: PhotoItem[];
}

const img = (name: string) => `/images/portfolio/${name}.jpg`;

export const photoAlbums: PhotoAlbum[] = [
  {
    slug: "nhung-den-quat-ren",
    title: "Nhung đen & quạt ren",
    subtitle: "Sườn xám nhung đen, quạt ren và rèm nhung đỏ — một buổi chụp editorial tông trầm.",
    concept: "Editorial",
    setting: "Studio & hành lang gạch bông",
    mood: "Low-key · Sang trọng",
    coverImage: img("ed-01"),
    story:
      "Concept lấy cảm hứng từ vẻ đẹp cổ điển: tóc tết, sườn xám nhung đen và chiếc quạt ren che nửa khuôn mặt. Ánh sáng tối giản để thần thái và ánh mắt dẫn dắt khung hình.",
    photos: [
      {
        id: "ed-01",
        src: img("ed-01"),
        alt: "Thảo Vy mặc sườn xám nhung đen, giơ quạt ren bên khung cửa chớp",
        caption: "Quạt ren, tóc tết và hành lang gạch bông.",
        aspect: "portrait",
        tag: "Editorial",
      },
      {
        id: "ed-02",
        src: img("ed-02"),
        alt: "Cận mặt Thảo Vy, quạt ren che nửa khuôn mặt",
        caption: "Nửa khuôn mặt sau lớp ren.",
        aspect: "portrait",
        tag: "Beauty close-up",
      },
      {
        id: "ed-03",
        src: img("ed-03"),
        alt: "Cận mặt Thảo Vy nhìn thẳng vào ống kính, bên cạnh quạt ren",
        caption: "Ánh mắt nhìn thẳng — không cần nói nhiều.",
        aspect: "portrait",
        tag: "Beauty close-up",
      },
      {
        id: "ed-04",
        src: img("ed-04"),
        alt: "Thảo Vy đứng sau tấm rèm nhung đỏ, ngước nhìn lên",
        caption: "Sau tấm rèm nhung đỏ.",
        aspect: "portrait",
        tag: "Editorial",
      },
      {
        id: "ed-05",
        src: img("ed-05"),
        alt: "Thảo Vy nép sau rèm nhung đỏ, nhìn về phía máy ảnh",
        caption: "Một ánh nhìn hé lộ.",
        aspect: "portrait",
        tag: "Editorial",
      },
    ],
  },
  {
    slug: "ao-dai-co-phuc",
    title: "Áo dài & cổ phục",
    subtitle: "Áo dài trắng, nón lá, cổ phục tím và yếm — những khung hình mang nét truyền thống.",
    concept: "Truyền thống",
    setting: "Studio & không gian cổ",
    mood: "Áo dài · Cổ phục",
    coverImage: img("td-01"),
    story:
      "Tuyển chọn từ các buổi chụp áo dài và cổ phục: từ khăn vấn, nón lá đến quạt tròn và chum nước. Đây cũng là kiểu concept mình sẵn sàng làm mẫu cho studio áo dài và kỷ yếu.",
    photos: [
      {
        id: "td-01",
        src: img("td-01"),
        alt: "Thảo Vy mặc áo dài trắng, đội khăn vấn, ngồi cạnh bình hoa ly",
        caption: "Khăn vấn, áo dài trắng và bình hoa ly.",
        aspect: "portrait",
        tag: "Áo dài",
      },
      {
        id: "td-02",
        src: img("td-02"),
        alt: "Thảo Vy mặc áo dài trắng, cầm nón lá trước cánh cửa gỗ chạm",
        caption: "Nón lá trước cánh cửa gỗ chạm khắc.",
        aspect: "portrait",
        tag: "Áo dài",
      },
      {
        id: "td-03",
        src: img("td-03"),
        alt: "Thảo Vy mặc cổ phục tím, tựa đầu bên miệng chum nước có hoa tím",
        caption: "Cổ phục tím bên chum nước.",
        aspect: "portrait",
        tag: "Cổ phục",
      },
      {
        id: "td-04",
        src: img("td-04"),
        alt: "Thảo Vy mặc yếm trắng, tóc tết, giơ quạt tròn dưới mái ngói",
        caption: "Yếm trắng, quạt tròn và mái ngói đỏ.",
        aspect: "portrait",
        tag: "Cổ phục",
      },
      {
        id: "td-05",
        src: img("td-05"),
        alt: "Thảo Vy mặc áo dài trắng quàng khăn rằn",
        caption: "Áo dài trắng và khăn rằn.",
        aspect: "portrait",
        tag: "Áo dài",
      },
    ],
  },
  {
    slug: "nang-va-gio",
    title: "Nắng & gió",
    subtitle: "Váy trắng giữa vườn, váy đỏ trên bậc gạch và váy xanh trước biển.",
    concept: "Lifestyle · Ngoài trời",
    setting: "Sân vườn, phố & biển",
    mood: "Ánh sáng tự nhiên",
    coverImage: img("ls-01"),
    story:
      "Những buổi chụp ngoài trời với ánh sáng tự nhiên — nơi mình thoải mái chuyển dáng theo gió, theo nắng và theo từng bối cảnh.",
    photos: [
      {
        id: "ls-01",
        src: img("ls-01"),
        alt: "Thảo Vy mặc váy trắng ngồi trên lan can trước căn nhà kiểu cổ điển",
        caption: "Lan can, cột cổ điển và bụi hoa trắng.",
        aspect: "landscape",
        tag: "Lifestyle",
      },
      {
        id: "ls-02",
        src: img("ls-02"),
        alt: "Chân dung Thảo Vy giữa khu vườn xanh",
        caption: "Nắng xuyên qua tán lá.",
        aspect: "portrait",
        tag: "Chân dung",
      },
      {
        id: "ls-03",
        src: img("ls-03"),
        alt: "Thảo Vy mặc váy ren trắng cầm bó hoa, đi giữa lối vườn",
        caption: "Bó hoa trắng trên lối vườn.",
        aspect: "landscape",
        tag: "Lifestyle",
      },
      {
        id: "ls-04",
        src: img("ls-04"),
        alt: "Thảo Vy mặc váy lụa đỏ rượu vang bước xuống bậc gạch",
        caption: "Váy đỏ trên bậc gạch cũ.",
        aspect: "portrait",
        tag: "Fashion",
      },
      {
        id: "ls-05",
        src: img("ls-05"),
        alt: "Thảo Vy mặc đầm màu be, tựa lan can trước bức tường cũ",
        caption: "Đầm be và bức tường loang màu thời gian.",
        aspect: "portrait",
        tag: "Street",
      },
      {
        id: "ls-06",
        src: img("ls-06"),
        alt: "Thảo Vy mặc váy xanh đứng trên ghềnh đá cạnh biển",
        caption: "Váy xanh bay trong gió biển.",
        aspect: "portrait",
        tag: "Lifestyle",
      },
      {
        id: "ls-07",
        src: img("ls-07"),
        alt: "Thảo Vy mặc váy xanh quay lưng về phía sóng biển",
        caption: "Quay lưng về phía sóng.",
        aspect: "portrait",
        tag: "Lifestyle",
      },
    ],
  },
];

export function getAlbumBySlug(slug: string): PhotoAlbum | undefined {
  return photoAlbums.find((album) => album.slug === slug);
}
