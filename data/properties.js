/**
 * ============================================================================
 * DANH SÁCH SẢN PHẨM BẤT ĐỘNG SẢN — PHAMNGOCQUYNH.COM
 * ============================================================================
 * HƯỚNG DẪN THÊM SẢN PHẨM MỚI (DÀNH CHO NGƯỜI KHÔNG BIẾT LẬP TRÌNH):
 * 1. Sao chép một khối từ dấu { đến dấu }, bên dưới (nhớ giữ dấu phẩy ngăn cách).
 * 2. Thay đổi thông tin: code, title, location, type, area, legal, price...
 * 3. Khi nhập sản phẩm THẬT, đổi dòng `isSample: true` thành `isSample: false`
 *    (website sẽ tự động tắt nhãn "Mẫu tham khảo" cho sản phẩm đó).
 * 4. Ảnh sản phẩm lưu vào thư mục `assets/images/` rồi ghi đường dẫn vào mục `images`.
 * ============================================================================
 */

window.PNQ_PROPERTIES = [
  {
    id: "pnq-001",
    code: "PNQ-001",
    title: "Biệt Thự Nghỉ Dưỡng Đồi Thông — Khu Nam Ban",
    location: "Nam Ban Lâm Hà",
    type: "Biệt thự nghỉ dưỡng",
    group: "nha-o",
    purpose: "Nghỉ dưỡng gia đình",
    area: "Cập nhật theo thực tế",
    legal: "Xác minh hồ sơ trực tiếp",
    price: "Liên hệ",
    status: "Mẫu tham khảo",
    isSample: true,
    summary:
      "Dòng sản phẩm biệt thự nghỉ dưỡng mang kiến trúc gỗ – kính hài hòa cùng cảnh quan rừng thông thoáng mát tại khu vực Nam Ban Lâm Hà.",
    description:
      "Mẫu cấu trúc giới thiệu phân khúc biệt thự nghỉ dưỡng cao nguyên dành cho gia đình muốn sở hữu không gian nghỉ ngơi cuối tuần gần Đà Lạt. Khi bạn thay bằng sản phẩm thật, hãy cập nhật diện tích đất, diện tích xây dựng, thông tin pháp lý thực tế và mức giá niêm yết tại đây.",
    images: [
      "assets/images/prop-1.jpg",
      "assets/images/brand-intro.jpg",
      "assets/images/hero-dalat.jpg"
    ],
    highlights: [
      "Khu vực Nam Ban Lâm Hà kết nối thuận tiện hướng đi trung tâm TP. Đà Lạt và sân bay Liên Khương.",
      "Không gian thiết kế ưu tiên mảng xanh, tầm nhìn thoáng và ánh sáng tự nhiên.",
      "Thông tin diện tích, hiện trạng và báo giá thực tế vui lòng liên hệ trực tiếp 0901.599.529."
    ]
  },
  {
    id: "pnq-002",
    code: "PNQ-002",
    title: "Đất Nền View Thung Lũng Xanh — Khu Nam Hà",
    location: "Nam Hà Lâm Hà",
    type: "Đất nền view đồi",
    group: "dat-dai",
    purpose: "Đầu tư dài hạn",
    area: "Cập nhật theo thực tế",
    legal: "Xác minh hồ sơ trực tiếp",
    price: "Liên hệ",
    status: "Mẫu tham khảo",
    isSample: true,
    summary:
      "Dòng đất nền cao thoáng với tầm nhìn mở hướng đồi xanh và thung lũng cao nguyên tại khu vực Nam Hà Lâm Hà.",
    description:
      "Mẫu hiển thị cho nhóm sản phẩm đất nền có lợi thế cảnh quan tự nhiên tại Nam Hà Lâm Hà, phù hợp khách hàng tìm hiểu quỹ đất tích lũy dài hạn hoặc xây dựng nhà nghỉ dưỡng theo nhu cầu riêng.",
    images: [
      "assets/images/prop-2.jpg",
      "assets/images/prop-6.jpg"
    ],
    highlights: [
      "Khí hậu cao nguyên ôn hòa quanh năm, cảnh quan xanh mát đặc trưng vùng ven Đà Lạt.",
      "Phù hợp định hướng đầu tư trung – dài hạn hoặc quy hoạch khuôn viên nghỉ dưỡng cá nhân.",
      "Hỗ trợ khách hàng khảo sát thực địa và đối chiếu hồ sơ trực tiếp khi trao đổi."
    ]
  },
  {
    id: "pnq-003",
    code: "PNQ-003",
    title: "Quỹ Đất Kết Nối Trục Giao Thông — Khu Đinh Văn",
    location: "Đinh Văn Lâm Hà",
    type: "Quỹ đất trục chính",
    group: "khai-thac",
    purpose: "Đầu tư dài hạn",
    area: "Cập nhật theo thực tế",
    legal: "Xác minh hồ sơ trực tiếp",
    price: "Liên hệ",
    status: "Mẫu tham khảo",
    isSample: true,
    summary:
      "Dòng quỹ đất có lợi thế tiếp cận các tuyến đường kết nối trung tâm hành chính huyện Lâm Hà tại khu vực Đinh Văn.",
    description:
      "Mẫu giới thiệu quỹ đất thuộc khu vực trung tâm Đinh Văn Lâm Hà — nơi tập trung tiện ích dân sinh, hạ tầng giao thông đồng bộ và khả năng kết nối linh hoạt đến các xã lân cận cũng như hướng Đà Lạt.",
    images: [
      "assets/images/prop-6.jpg",
      "assets/images/prop-2.jpg"
    ],
    highlights: [
      "Khu vực Đinh Văn giữ vai trò trung tâm hành chính – thương mại của huyện Lâm Hà.",
      "Thuận tiện di chuyển, dễ khảo sát thực tế và đánh giá tiềm năng hạ tầng khu vực.",
      "Vui lòng gọi 0901.599.529 hoặc nhắn Zalo để nhận danh sách sản phẩm thực tế đang mở bán."
    ]
  },
  {
    id: "pnq-004",
    code: "PNQ-004",
    title: "Đất Vườn Sinh Thái Cao Nguyên — Khu Phú Sơn",
    location: "Phú Sơn Lâm Hà",
    type: "Đất vườn sinh thái",
    group: "dat-dai",
    purpose: "Nghỉ dưỡng gia đình",
    area: "Cập nhật theo thực tế",
    legal: "Xác minh hồ sơ trực tiếp",
    price: "Liên hệ",
    status: "Mẫu tham khảo",
    isSample: true,
    summary:
      "Dòng sản phẩm đất vườn rộng rãi, không gian xanh yên tĩnh, phù hợp mô hình vườn cây kết hợp thư giãn tại Phú Sơn Lâm Hà.",
    description:
      "Mẫu trình bày phân khúc đất vườn sinh thái tại Phú Sơn Lâm Hà dành cho khách hàng yêu thích thiên nhiên, mong muốn kiến tạo khu vườn nghỉ cuối tuần hoặc không gian sống chậm giữa cao nguyên.",
    images: [
      "assets/images/prop-4.jpg",
      "assets/images/brand-intro.jpg"
    ],
    highlights: [
      "Không gian thiên nhiên trong lành, phù hợp phát triển vườn cây và tiểu cảnh nghỉ ngơi.",
      "Dễ dàng tùy biến công năng sử dụng theo đúng quy định quy hoạch địa phương.",
      "Thông số thửa đất, đường tiếp cận và đơn giá thực tế được cung cấp khi liên hệ."
    ]
  },
  {
    id: "pnq-005",
    code: "PNQ-005",
    title: "Nhà Vườn Hiện Đại Vùng Ven — Khu Tân Hà",
    location: "Tân Hà Lâm Hà",
    type: "Nhà vườn vùng ven",
    group: "nha-o",
    purpose: "An cư vùng ven",
    area: "Cập nhật theo thực tế",
    legal: "Xác minh hồ sơ trực tiếp",
    price: "Liên hệ",
    status: "Mẫu tham khảo",
    isSample: true,
    summary:
      "Dòng nhà vườn một tầng hiện đại kết hợp sân vườn thoáng rộng, hướng tới nhu cầu an cư yên bình tại Tân Hà Lâm Hà.",
    description:
      "Mẫu cấu trúc giới thiệu nhà vườn hoàn thiện dành cho gia đình muốn chuyển về sinh sống lâu dài hoặc nghỉ dưỡng định kỳ tại khu vực Tân Hà Lâm Hà với không gian tiện nghi và gần gũi mảng xanh.",
    images: [
      "assets/images/prop-5.jpg",
      "assets/images/prop-1.jpg"
    ],
    highlights: [
      "Thiết kế một tầng hiện đại, phù hợp cho gia đình nhiều thế hệ.",
      "Khu dân cư yên tĩnh, cân bằng giữa sự riêng tư và khả năng tiếp cận tiện ích thiết yếu.",
      "Liên hệ hotline/Zalo 0901.599.529 để xem các căn nhà vườn thực tế phù hợp ngân sách."
    ]
  },
  {
    id: "pnq-006",
    code: "PNQ-006",
    title: "Tổ Hợp Homestay Sinh Thái — Khu Phúc Thọ",
    location: "Phúc Thọ Lâm Hà",
    type: "Homestay / Nghỉ dưỡng",
    group: "khai-thac",
    purpose: "Khai thác lưu trú",
    area: "Cập nhật theo thực tế",
    legal: "Xác minh hồ sơ trực tiếp",
    price: "Liên hệ",
    status: "Mẫu tham khảo",
    isSample: true,
    summary:
      "Mô hình bất động sản nghỉ dưỡng phong cách bungalow gỗ gần gũi thiên nhiên, tham khảo cho định hướng khai thác lưu trú tại Phúc Thọ Lâm Hà.",
    description:
      "Mẫu hiển thị phân khúc bất động sản du lịch – homestay sinh thái tại khu vực Phúc Thọ Lâm Hà, giúp nhà đầu tư hình dung cách trình bày các sản phẩm có định hướng khai thác dịch vụ lưu trú cao nguyên.",
    images: [
      "assets/images/prop-3.jpg",
      "assets/images/hero-dalat.jpg"
    ],
    highlights: [
      "Kiến trúc bungalow gỗ – kính giàu bản sắc cao nguyên, tạo điểm nhấn thu hút khách nghỉ dưỡng.",
      "Phù hợp khách hàng tìm hiểu mô hình lưu trú quy mô vừa kết hợp trải nghiệm thiên nhiên.",
      "Mọi thông số hiện trạng, pháp lý xây dựng và giá chuyển nhượng sẽ được xác minh thực tế."
    ]
  },
  {
    id: "pnq-007",
    code: "PNQ-007",
    title: "Biệt Thự Sân Vườn Ven Đà Lạt — Khu Mê Linh",
    location: "Mê Linh Lâm Hà",
    type: "Biệt thự nghỉ dưỡng",
    group: "nha-o",
    purpose: "Nghỉ dưỡng gia đình",
    area: "Cập nhật theo thực tế",
    legal: "Xác minh hồ sơ trực tiếp",
    price: "Liên hệ",
    status: "Mẫu tham khảo",
    isSample: true,
    summary:
      "Sản phẩm mẫu giới thiệu dòng biệt thự sân vườn nằm trên tuyến kết nối giữa Lâm Hà và trung tâm TP. Đà Lạt.",
    description:
      "Mẫu bổ sung giúp kiểm tra tính năng 'Xem thêm sản phẩm' khi kho hàng vượt quá 6 bất động sản. Khu vực Mê Linh giáp ranh vùng ven Đà Lạt được nhiều khách hàng tìm hiểu nhờ cảnh quan đồi thông và khí hậu mát mẻ.",
    images: [
      "assets/images/brand-intro.jpg",
      "assets/images/prop-1.jpg"
    ],
    highlights: [
      "Vị trí nằm trên trục kết nối thuận lợi hướng về đèo Tà Nung và trung tâm TP. Đà Lạt.",
      "Không gian sân hiên rộng mở hướng thung lũng rừng thông đặc trưng.",
      "Liên hệ 0901.599.529 để cập nhật nguồn hàng thật mới nhất tại Mê Linh và vùng ven."
    ]
  },
  {
    id: "pnq-008",
    code: "PNQ-008",
    title: "Đất Vườn Nghỉ Dưỡng Vùng Ven — Khu Tà Nung",
    location: "Tà Nung – Ven Đà Lạt",
    type: "Đất vườn sinh thái",
    group: "dat-dai",
    purpose: "Đầu tư dài hạn",
    area: "Cập nhật theo thực tế",
    legal: "Xác minh hồ sơ trực tiếp",
    price: "Liên hệ",
    status: "Mẫu tham khảo",
    isSample: true,
    summary:
      "Sản phẩm mẫu đại diện phân khúc đất vườn sinh thái vùng ven Đà Lạt, thuận tiện di chuyển giữa Tà Nung và Lâm Hà.",
    description:
      "Mẫu bổ sung dành cho khu vực vùng ven Đà Lạt giúp bạn dễ dàng thay thế ngay khi có sản phẩm thật tại Tà Nung hoặc các xã giáp ranh Lâm Hà.",
    images: [
      "assets/images/hero-dalat.jpg",
      "assets/images/prop-4.jpg"
    ],
    highlights: [
      "Tuyến hành lang kết nối du lịch sinh thái quen thuộc giữa Đà Lạt và Nam Ban – Lâm Hà.",
      "Thích hợp định hướng tìm hiểu không gian nghỉ dưỡng gần trung tâm thành phố.",
      "Thông tin thực tế về vị trí thửa đất, pháp lý và giá bán vui lòng trao đổi trực tiếp."
    ]
  }
];
