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

const img = (key: number | string) => `/images/portfolio/img-${key}.jpg`;

const photo = (
  key: number | string,
  alt: string,
  caption: string,
  tag: string,
  aspect: PhotoItem["aspect"]
): PhotoItem => ({ id: `img-${key}`, src: img(key), alt, caption, aspect, tag });

/*
 * Mỗi album = một buổi chụp / một concept, hiển thị đầy đủ ảnh đang có.
 * Chưa đăng: áo dài khăn rằn (8626) — theo ý Vy không đưa vào.
 */
export const photoAlbums: PhotoAlbum[] = [
  {
    slug: "vay-lua-do",
    title: "Váy lụa đỏ",
    subtitle: "Váy lụa đỏ rượu vang, tường vàng ấm và ánh đèn quán cà phê.",
    concept: "Fashion · Glam",
    setting: "Quán cà phê tường vàng & bậc gạch",
    mood: "Ấm · Quyến rũ",
    coverImage: img(2620),
    story:
      "Chiếc váy lụa đỏ một vai giữa không gian tường vàng, đèn tường và đôi cánh trắng. Tông màu ấm làm nổi chất lụa và thần thái.",
    photos: [
      photo(
        2620,
        "Thảo Vy mặc váy lụa đỏ ngồi bên bàn gỗ, cầm điện thoại, ngón tay chạm môi",
        "Ánh đèn vàng bên bàn gỗ.",
        "Fashion",
        "portrait"
      ),
      photo(
        2603,
        "Thảo Vy mặc váy lụa đỏ một vai đứng trước đôi cánh thiên thần trắng",
        "Đôi cánh trắng và váy đỏ.",
        "Editorial",
        "portrait"
      ),
      photo(
        2606,
        "Thảo Vy mặc váy lụa đỏ rượu vang bước xuống bậc gạch",
        "Váy đỏ trên bậc gạch cũ.",
        "Fashion",
        "portrait"
      ),
    ],
  },
  {
    slug: "corset-den",
    title: "Corset đen",
    subtitle: "Đầm corset đen dài trên lối đá giữa khu vườn xanh.",
    concept: "Glam · Editorial",
    setting: "Sân vườn & phòng cổ điển",
    mood: "Quyến rũ · Sang trọng",
    coverImage: img(3879),
    story:
      "Một bộ đầm corset đen, hai bối cảnh: lối đi lát đá giữa vườn và căn phòng ấm ánh đèn. Tông đen làm nổi thần thái và đường nét.",
    photos: [
      photo(
        3879,
        "Thảo Vy mặc đầm corset đen dài đứng trên lối đi lát đá giữa vườn",
        "Lối đá giữa khu vườn xanh.",
        "Editorial",
        "portrait"
      ),
      photo(
        5633,
        "Thảo Vy mặc đầm corset đen, ngồi trong căn phòng cổ điển",
        "Corset đen và ánh đèn vàng trong phòng.",
        "Glam",
        "portrait"
      ),
      photo(
        6323,
        "Thảo Vy mặc đầm corset đen, tựa lan can đá trong vườn, tay che miệng cười",
        "Nụ cười bên lan can đá.",
        "Glam",
        "landscape"
      ),
    ],
  },
  {
    slug: "ao-dai-tim",
    title: "Áo dài tím",
    subtitle: "Áo dài tím, tóc tết và khuyên tai ngọc giữa không gian nhà cổ.",
    concept: "Truyền thống",
    setting: "Nhà cổ, tường gạch & chum gốm",
    mood: "Hoài cổ · Dịu dàng",
    coverImage: img(3399),
    story:
      "Áo dài tím giữa nhà cổ: chum gốm, bình hoa ly, tường gạch nắng chiều và mái ngói rêu. Bộ ảnh hợp với các studio áo dài cần mẫu cho concept truyền thống.",
    photos: [
      photo(
        3399,
        "Thảo Vy mặc áo dài tím ngồi giữa những chum gốm trong nhà cổ",
        "Giữa những chum gốm.",
        "Áo dài",
        "portrait"
      ),
      photo(
        3400,
        "Thảo Vy mặc áo dài tím đứng bên tường gạch",
        "Nắng chiều trên bức tường gạch.",
        "Áo dài",
        "portrait"
      ),
      photo(
        3485,
        "Thảo Vy mặc áo dài tím, tựa vào bức tường mái ngói rêu",
        "Mái ngói rêu phong.",
        "Áo dài",
        "portrait"
      ),
      photo(
        3489,
        "Chân dung Thảo Vy mặc áo dài tím, nhìn về phía máy ảnh",
        "Chân dung với khuyên tai ngọc.",
        "Chân dung",
        "portrait"
      ),
      photo(
        3557,
        "Thảo Vy mặc áo dài tím ngồi tựa bình gốm trong nhà cổ",
        "Tựa bình gốm trong nhà cổ.",
        "Áo dài",
        "portrait"
      ),
      photo(
        3779,
        "Thảo Vy mặc áo dài tím, tựa đầu bên miệng chum nước có hoa tím",
        "Bên chum nước hoa tím.",
        "Áo dài",
        "portrait"
      ),
    ],
  },
  {
    slug: "khan-van-ao-dai-trang",
    title: "Khăn vấn & áo dài trắng",
    subtitle: "Áo dài trắng, khăn vấn đen, bình hoa ly và quạt gỗ trong studio.",
    concept: "Truyền thống",
    setting: "Studio",
    mood: "Cổ điển · Thanh lịch",
    coverImage: img(9626),
    story:
      "Concept áo dài trắng với khăn vấn, chuỗi hạt và bình sứ hoa lam — tĩnh, chỉn chu, đậm chất hoài cổ. Kiểu concept mình sẵn sàng làm mẫu cho studio áo dài và kỷ yếu.",
    photos: [
      photo(
        9626,
        "Thảo Vy mặc áo dài trắng, đội khăn vấn, ngồi cạnh bình hoa ly",
        "Khăn vấn và bình hoa ly.",
        "Áo dài",
        "portrait"
      ),
      photo(
        9638,
        "Thảo Vy mặc áo dài trắng, đội khăn vấn, che nửa mặt bằng quạt gỗ",
        "Quạt gỗ che nửa khuôn mặt.",
        "Áo dài",
        "portrait"
      ),
      photo(
        9636,
        "Thảo Vy mặc áo dài trắng, tựa đầu trên bàn gỗ cạnh bình sứ",
        "Tựa đầu bên bình sứ.",
        "Áo dài",
        "portrait"
      ),
    ],
  },
  {
    slug: "street-corset-nau",
    title: "Street style · Corset nâu",
    subtitle: "Corset nâu, chân váy xếp ly, kính râm và bãi cỏ rộng.",
    concept: "Street style",
    setting: "Ngoài trời · bãi cỏ",
    mood: "Cá tính · Năng động",
    coverImage: img(8266),
    story:
      "Concept street style đúng chất mình nhất: outfit mạnh, dáng tự do, không gò bó trong một kiểu pose. Trời âm u nên tông ảnh trầm, làm nổi màu nâu của trang phục.",
    photos: [
      photo(
        8266,
        "Thảo Vy mặc corset nâu, đeo kính râm, tay vuốt tóc trên bãi cỏ",
        "Kính râm và corset nâu.",
        "Street style",
        "portrait"
      ),
      photo(
        8267,
        "Thảo Vy mặc corset nâu và chân váy xếp ly, đứng giữa bãi cỏ",
        "Dáng đứng tự do giữa bãi cỏ.",
        "Street style",
        "portrait"
      ),
      photo(
        8265,
        "Thảo Vy toàn thân trên bãi cỏ rộng, mặc chân váy xếp ly và bốt trắng",
        "Toàn thân, bốt trắng và khoảng trời rộng.",
        "Street style",
        "portrait"
      ),
      photo(
        8268,
        "Thảo Vy nằm trên cỏ, nhắm mắt, ảnh chụp từ trên xuống",
        "Nằm trên cỏ — góc chụp từ trên xuống.",
        "Editorial",
        "portrait"
      ),
    ],
  },
  {
    slug: "nhung-den-quat-ren",
    title: "Nhung đen & quạt ren",
    subtitle: "Sườn xám nhung đen, quạt ren và rèm nhung đỏ — editorial tông trầm.",
    concept: "Editorial",
    setting: "Studio & hành lang gạch bông",
    mood: "Low-key · Sang trọng",
    coverImage: img(5506),
    story:
      "Concept lấy cảm hứng từ vẻ đẹp cổ điển: tóc tết, sườn xám nhung đen và chiếc quạt ren che nửa khuôn mặt. Ánh sáng tối giản để thần thái và ánh mắt dẫn dắt khung hình.",
    photos: [
      photo(
        5506,
        "Thảo Vy mặc sườn xám nhung đen, giơ quạt ren bên khung cửa chớp",
        "Quạt ren, tóc tết và hành lang gạch bông.",
        "Editorial",
        "portrait"
      ),
      photo(
        5497,
        "Cận mặt Thảo Vy nhìn thẳng vào ống kính, bên cạnh quạt ren",
        "Ánh mắt nhìn thẳng — không cần nói nhiều.",
        "Beauty close-up",
        "portrait"
      ),
      photo(
        5471,
        "Thảo Vy đứng sau tấm rèm nhung đỏ, ngước nhìn lên",
        "Sau tấm rèm nhung đỏ.",
        "Editorial",
        "portrait"
      ),
      photo(
        5496,
        "Cận mặt Thảo Vy, quạt ren che nửa khuôn mặt",
        "Nửa khuôn mặt sau lớp ren.",
        "Beauty close-up",
        "portrait"
      ),
      photo(
        5472,
        "Thảo Vy nép sau rèm nhung đỏ, nhìn về phía máy ảnh",
        "Một ánh nhìn hé lộ.",
        "Editorial",
        "portrait"
      ),
    ],
  },
  {
    slug: "dam-nau-ban-cong",
    title: "Đầm nâu & ban công cũ",
    subtitle: "Đầm halter nâu ôm dáng, ánh đèn vàng và ban công nhà cũ lúc chạng vạng.",
    concept: "Fashion · Glam",
    setting: "Cầu thang & ban công nhà cũ",
    mood: "Ấm · Quyến rũ",
    coverImage: img(3650),
    story:
      "Một chiếc đầm halter nâu, hai góc nhà: cầu thang dưới ngọn đèn tường và ban công lan can trắng lúc chạng vạng. Bộ ảnh tập trung vào phom dáng và những cái ngoái nhìn qua vai.",
    photos: [
      photo(
        3650,
        "Thảo Vy mặc đầm halter nâu, đứng bên lan can ban công, ngoái nhìn qua vai",
        "Ngoái nhìn qua vai ở ban công.",
        "Fashion",
        "portrait"
      ),
      photo(
        3651,
        "Thảo Vy mặc đầm nâu tựa lan can trước bức tường cũ, ngửa mặt",
        "Bức tường loang màu thời gian.",
        "Editorial",
        "portrait"
      ),
      photo(
        1557,
        "Thảo Vy mặc đầm halter nâu đứng ở chân cầu thang dưới ngọn đèn tường",
        "Dưới ngọn đèn tường.",
        "Glam",
        "portrait"
      ),
      photo(
        3648,
        "Thảo Vy mặc đầm nâu quay lưng, tựa lan can trắng nhìn ra ngoài",
        "Lan can trắng lúc chạng vạng.",
        "Fashion",
        "portrait"
      ),
      photo(
        1558,
        "Thảo Vy mặc đầm nâu, một tay vịn cầu thang gỗ, nhìn xuống",
        "Tay vịn cầu thang gỗ.",
        "Glam",
        "portrait"
      ),
    ],
  },
  {
    slug: "vay-trang-biet-thu",
    title: "Váy trắng & biệt thự nắng",
    subtitle: "Váy halter trắng, lan can vàng nắng và cánh cửa gỗ vòm cổ điển.",
    concept: "Lifestyle · Editorial",
    setting: "Biệt thự cổ điển & sân vườn",
    mood: "Trong trẻo · Ánh sáng tự nhiên",
    coverImage: img(7550),
    story:
      "Buổi chụp ngoài trời với ánh nắng trưa: tường vàng, lan can con tiện, cột La Mã và một cánh cửa gỗ vòm đã cũ. Váy trắng giữ cho cả bộ ảnh nhẹ và sáng.",
    photos: [
      photo(
        7550,
        "Thảo Vy mặc váy trắng ngồi ghế trong suốt trước cánh cửa gỗ vòm",
        "Trước cánh cửa gỗ vòm.",
        "Editorial",
        "portrait"
      ),
      photo(
        2517,
        "Chân dung Thảo Vy mặc váy halter trắng giữa khu vườn xanh",
        "Nắng xuyên qua tán lá.",
        "Chân dung",
        "portrait"
      ),
      photo(
        7552,
        "Thảo Vy mặc váy halter trắng, tựa tay lên lan can vàng, nghiêng đầu mỉm cười",
        "Tựa lan can vàng nắng.",
        "Lifestyle",
        "portrait"
      ),
      photo(
        7551,
        "Thảo Vy mặc váy trắng ngồi trên lan can trước căn nhà kiểu cổ điển",
        "Lan can, cột cổ điển và bụi hoa trắng.",
        "Lifestyle",
        "landscape"
      ),
      photo(
        7553,
        "Thảo Vy mặc váy trắng ngồi tựa lan can, ngửa mặt đón nắng",
        "Đón nắng bên lan can.",
        "Lifestyle",
        "portrait"
      ),
    ],
  },
  {
    slug: "yem-quat-tron",
    title: "Yếm & quạt tròn",
    subtitle: "Yếm trắng, váy đỏ, tóc tết và quạt tròn dưới mái ngói.",
    concept: "Cổ phục",
    setting: "Nhà cổ & cửa gỗ",
    mood: "Nữ tính · Truyền thống",
    coverImage: img(6763),
    story:
      "Concept yếm trắng phối váy đỏ, tóc tết một bên — mềm mại nhưng vẫn có điểm nhấn màu sắc. Ánh nắng tự nhiên làm nổi chất vải mỏng của yếm.",
    photos: [
      photo(
        6763,
        "Thảo Vy mặc yếm trắng và váy đỏ, đứng trước cánh cửa gỗ",
        "Yếm trắng trước cánh cửa gỗ.",
        "Cổ phục",
        "portrait"
      ),
      photo(
        6762,
        "Thảo Vy mặc yếm trắng, tóc tết, giơ quạt tròn dưới mái ngói",
        "Quạt tròn và mái ngói đỏ.",
        "Cổ phục",
        "portrait"
      ),
      photo(
        6765,
        "Thảo Vy mặc yếm trắng, quay lưng trước cánh cửa gỗ",
        "Dáng nghiêng quay lưng.",
        "Cổ phục",
        "portrait"
      ),
      photo(
        6761,
        "Thảo Vy mặc yếm trắng ngồi bên hoa, nhìn xuống",
        "Bên những bông hoa vàng.",
        "Cổ phục",
        "portrait"
      ),
      photo(
        6767,
        "Thảo Vy mặc yếm trắng và váy đỏ, ngồi bên cối đá",
        "Nghỉ chân bên cối đá.",
        "Cổ phục",
        "portrait"
      ),
    ],
  },
  {
    slug: "non-la",
    title: "Nón lá & áo dài cách tân",
    subtitle: "Áo dài trắng phối quần đỏ, tóc tết dài và chiếc nón lá.",
    concept: "Truyền thống",
    setting: "Cửa gỗ chạm & phố",
    mood: "Tươi tắn · Duyên dáng",
    coverImage: img(5509),
    story:
      "Áo dài cách tân trắng, quần lụa đỏ và nón lá — đặt cạnh cánh cửa gỗ chạm khắc rồi mang ra giữa phố hiện đại. Một concept truyền thống nhưng chuyển động tự nhiên.",
    photos: [
      photo(
        5509,
        "Thảo Vy mặc áo dài trắng, cầm nón lá trước cánh cửa gỗ chạm",
        "Nón lá trước cánh cửa gỗ chạm khắc.",
        "Áo dài",
        "portrait"
      ),
      photo(
        5515,
        "Thảo Vy mặc áo dài trắng quần đỏ, giữ nón lá, xoay người trước mặt tiền nan gỗ",
        "Xoay người giữa phố.",
        "Áo dài",
        "portrait"
      ),
      photo(
        5513,
        "Thảo Vy mặc áo dài trắng, đội nón lá, tóc tết dài",
        "Tóc tết dài và nón lá.",
        "Áo dài",
        "portrait"
      ),
      photo(
        5510,
        "Cận mặt Thảo Vy bên vành nón lá",
        "Cận mặt bên vành nón.",
        "Beauty close-up",
        "portrait"
      ),
    ],
  },
  {
    slug: "vay-cuoi-voan",
    title: "Váy cưới & voan",
    subtitle: "Váy ren trắng, khăn voan dài và bó hoa trắng giữa khu vườn.",
    concept: "Bridal",
    setting: "Sân vườn",
    mood: "Trong trẻo · Lãng mạn",
    coverImage: img(6369),
    story:
      "Concept váy cưới nhẹ nhàng: ren trắng, voan dài chạm đất và bó hoa trắng. Phù hợp để tham khảo cho các studio ảnh cưới hoặc thương hiệu váy cưới cần mẫu.",
    photos: [
      photo(
        6369,
        "Thảo Vy mặc váy cưới, voan dài, quay lưng đi giữa lối vườn",
        "Voan dài chạm đất trên lối vườn.",
        "Bridal",
        "portrait"
      ),
      photo(
        "bridal-veil",
        "Cận mặt Thảo Vy dưới lớp voan viền ren, ngước nhìn lên",
        "Ngước nhìn qua lớp voan ren.",
        "Beauty close-up",
        "portrait"
      ),
      photo(
        6373,
        "Thảo Vy mặc váy trắng ngồi cạnh đài phun nước",
        "Bên đài phun nước.",
        "Bridal",
        "landscape"
      ),
      photo(
        6365,
        "Thảo Vy mặc váy cưới ren trắng, trùm voan, ngồi trên lối đá",
        "Dưới lớp voan mỏng.",
        "Bridal",
        "portrait"
      ),
      photo(
        6363,
        "Thảo Vy mặc váy ren trắng cầm bó hoa, đi giữa lối vườn",
        "Bó hoa trắng trên lối vườn.",
        "Bridal",
        "landscape"
      ),
    ],
  },
  {
    slug: "gio-bien",
    title: "Gió biển",
    subtitle: "Váy xanh trên ghềnh đá và đầm đen lúc hoàng hôn.",
    concept: "Lifestyle · Ngoài trời",
    setting: "Biển",
    mood: "Tự do · Ánh sáng tự nhiên",
    coverImage: img(8377),
    story:
      "Những khung hình bên biển: gió, sóng và ánh hoàng hôn — nơi mình thả lỏng và chuyển dáng theo chuyển động của váy.",
    photos: [
      photo(
        8377,
        "Thảo Vy mặc váy xanh đứng trên ghềnh đá cạnh biển",
        "Váy xanh bay trong gió biển.",
        "Lifestyle",
        "portrait"
      ),
      photo(
        8363,
        "Thảo Vy mặc váy xanh quay lưng về phía sóng biển",
        "Quay lưng về phía sóng.",
        "Lifestyle",
        "portrait"
      ),
      photo(
        8340,
        "Thảo Vy mặc đầm đen đứng trên bãi biển lúc hoàng hôn",
        "Hoàng hôn trên bãi biển.",
        "Lifestyle",
        "portrait"
      ),
    ],
  },
];

export function getAlbumBySlug(slug: string): PhotoAlbum | undefined {
  return photoAlbums.find((album) => album.slug === slug);
}
