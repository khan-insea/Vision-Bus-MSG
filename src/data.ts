/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Doctor, PressItem, TimelineStation, GalleryItem, FeatureCard, CoreValue } from './types';

// Import local high-quality SVG images from the newly created images folder
import {
  doctorDung,
  doctorNam,
  doctorThu,
  galleryEyeTest,
  galleryBus,
  galleryHappyPatient,
  pressPlaceholder
} from './assets/images';

// Section 02 - Vì sao Vision Bus ra đời (4 Card Icon)
export const featureCards: FeatureCard[] = [
  {
    id: 'f1',
    title: 'Phát hiện sớm bệnh lý về mắt',
    description: 'Phát hiện sớm bệnh lý về mắt',
    icon: 'Eye'
  },
  {
    id: 'f2',
    title: 'Đưa dịch vụ nhãn khoa đến gần người dân',
    description: 'Đưa dịch vụ nhãn khoa đến gần người dân',
    icon: 'MapPin'
  },
  {
    id: 'f3',
    title: 'Hỗ trợ điều trị kịp thời',
    description: 'Hỗ trợ điều trị kịp thời',
    icon: 'Activity'
  },
  {
    id: 'f4',
    title: 'Bảo vệ thị lực và chất lượng cuộc sống',
    description: 'Bảo vệ thị lực và chất lượng cuộc sống',
    icon: 'Heart'
  }
];

// Section 03 - Trạm dừng Vision Bus (4 Counter Animation)
export const statisticsData = [
  { value: 15, suffix: '+', label: 'Địa phương triển khai', description: 'Các huyện, thị xã, xã đảo tại Kiên Giang và lân cận' },
  { value: 12500, suffix: '+', label: 'Lượt khám miễn phí', description: 'Bà con nông dân, người cao tuổi và trẻ em hoàn cảnh khó khăn' },
  { value: 1850, suffix: '+', label: 'Phát hiện bệnh lý nặng', description: 'Kịp thời tư vấn hướng điều trị ngăn biến chứng' },
  { value: 450, suffix: '+', label: 'Hỗ trợ phẫu thuật đục thủy tinh thể', description: 'Mang lại ánh sáng cuộc đời cho các hoàn cảnh khó khăn' }
];

// Section 04 - Sự khác biệt (3 giá trị cốt lõi)
export const coreValues: CoreValue[] = [
  {
    title: 'Chuyên môn',
    description: 'Thăm khám trực tiếp bởi đội ngũ Bác sĩ chuyên khoa giàu kinh nghiệm từ Bệnh viện Mắt Sài Gòn Kiên Giang.',
    detail: 'Quy trình khám lâm sàng chuẩn xác, chẩn đoán tận tâm, tư vấn trung thực theo phác đồ nhãn khoa quốc tế.',
    icon: 'Award',
    color: 'from-[#0D5EA6] to-[#5AA9E6]'
  },
  {
    title: 'Công nghệ',
    description: 'Trang bị máy đo khúc xạ tự động, máy soi đáy mắt di động thế hệ mới nhất ngay trên xe khám chuyên dụng.',
    detail: 'Hệ thống thiết bị tinh gọn nhưng hiện đại, đảm bảo độ chính xác tương đương với phòng khám tiêu chuẩn tại bệnh viện trung tâm.',
    icon: 'Cpu',
    color: 'from-[#00B4D8] to-[#5AA9E6]'
  },
  {
    title: 'Tận tâm',
    description: 'Thái độ ân cần, chu đáo, thấu hiểu khó khăn của bà con vùng xa. Khám bệnh bằng cả trái tim người thầy thuốc.',
    detail: 'Hỗ trợ phiên dịch tiếng Khmer tại các vùng đồng bào dân tộc, hỗ trợ dìu dắt người cao tuổi yếu chân, tư vấn dặn dò kỹ lưỡng sau khám.',
    icon: 'Sparkles',
    color: 'from-[#0D5EA6] to-[#00B4D8]'
  }
];

// Section 05 - Những người giữ ánh sáng (Bác sĩ)
export const doctorsData: Doctor[] = [
  {
    id: 'doc1',
    name: 'BS. CKII. Nguyễn Thị Mỹ Dung',
    role: 'Giám đốc chuyên môn',
    specialty: 'Chuyên khoa Đục thủy tinh thể & Glocom',
    image: doctorDung,
    bio: 'Hơn 20 năm cống hiến cho ngành nhãn khoa miền Tây, đã phẫu thuật thành công hơn 15.000 ca Phaco tái tạo thị lực.',
    experience: '22 năm kinh nghiệm',
    credentials: [
      'Tốt nghiệp Thạc sĩ / CKI / CKII Đại học Y Dược TP.HCM',
      'Thành viên Hội Nhãn khoa Việt Nam',
      'Chứng chỉ Phẫu thuật Phaco nâng cao tại Singapore'
    ]
  },
  {
    id: 'doc2',
    name: 'ThS. BS. Lê Hoàng Nam',
    role: 'Trưởng đoàn Khám Vision Bus',
    specialty: 'Chuyên khoa Tạo hình thẩm mỹ & Khúc xạ',
    image: doctorNam,
    bio: 'Gương mặt trẻ nhiệt huyết, đã đồng hành cùng hơn 50 chuyến xe Vision Bus vượt qua mọi địa hình sông nước miền Tây.',
    experience: '12 năm kinh nghiệm',
    credentials: [
      'Tốt nghiệp Thạc sĩ Nhãn khoa Đại học Y Hà Nội',
      'Chứng chỉ chuyên sâu khúc xạ và điều trị cận thị tiến triển',
      'Bác sĩ tình nguyện xuất sắc cấp tỉnh'
    ]
  },
  {
    id: 'doc3',
    name: 'BS. CKI. Trần Anh Thư',
    role: 'Bác sĩ Điều trị chính',
    specialty: 'Nhãn khoa Tổng quát & Đáy mắt',
    image: doctorThu,
    bio: 'Chuyên gia chẩn đoán các bệnh lý võng mạc đái tháo đường ở người già. Ân cần và tỉ mỉ trong từng ca khám.',
    experience: '8 năm kinh nghiệm',
    credentials: [
      'Tốt nghiệp CKI Đại học Y Dược Cần Thơ',
      'Khóa đào tạo chuyên sâu Đáy mắt tại Bệnh viện Mắt Trung ương',
      'Tư vấn viên dinh dưỡng & phòng ngừa mù lòa học đường'
    ]
  }
];

// Import all gallery images in the subfolders dynamically using Vite's glob import
const localGalleryImages = import.meta.glob('/src/assets/images/gallery/**/*.{png,jpg,jpeg,svg,webp}', { eager: true, import: 'default' });

const categoryFolders: Record<string, string> = {
  'khám và tầm soát': 'kham_va_tam_soat',
  'hoạt động bác sĩ': 'hoat_dong_bac_si',
  'người dân tham gia': 'nguoi_dan_tham_gia',
  'địa phương': 'dia_phuong',
  'hậu trường': 'hau_truong',
  'khoảnh khắc đáng nhớ': 'khoankhac_dang_nho'
};

// Helper to generate 20 thematic images for each gallery item
const getThematicImages = (category: string, primaryImage: string): string[] => {
  const folder = categoryFolders[category] || 'kham_va_tam_soat';
  
  // Get matching files
  const matchingKeys = Object.keys(localGalleryImages).filter(key => 
    key.includes(`/gallery/${folder}/img_`)
  );
  
  // Sort them numerically (e.g. img_2.svg before img_10.svg)
  matchingKeys.sort((a, b) => {
    const numA = parseInt(a.match(/img_(\d+)\./)?.[1] || '0', 10);
    const numB = parseInt(b.match(/img_(\d+)\./)?.[1] || '0', 10);
    return numA - numB;
  });

  const urls = matchingKeys.map(key => localGalleryImages[key] as string);
  
  // If we have local images, use them. Otherwise fallback.
  if (urls.length > 0) {
    return urls;
  }
  
  // Ultimate fallback
  return [primaryImage];
};

// Section 06 - Khoảnh khắc của niềm tin (Gallery Masonry)
export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    category: 'khám và tầm soát',
    title: 'Đo khúc xạ công nghệ cao',
    description: 'Bác sĩ đo mắt cho em nhỏ học sinh tiểu học tại huyện đảo Kiên Hải.',
    image: getThematicImages('khám và tầm soát', galleryEyeTest)[0] || galleryEyeTest,
    images: getThematicImages('khám và tầm soát', galleryEyeTest)
  },
  {
    id: 'g2',
    category: 'hoạt động bác sĩ',
    title: 'Khám đáy mắt lưu động',
    description: 'Bác sĩ Mỹ Dung sử dụng thiết bị cầm tay chuyên dụng soi võng mạc cho cụ già.',
    image: getThematicImages('hoạt động bác sĩ', galleryEyeTest)[0] || galleryEyeTest,
    images: getThematicImages('hoạt động bác sĩ', galleryEyeTest)
  },
  {
    id: 'g3',
    category: 'người dân tham gia',
    title: 'Nụ cười tìm lại ánh sáng',
    description: 'Cụ bà 75 tuổi tại Gò Quao cười rạng rỡ khi mắt sáng khỏe trở lại sau khi tháo băng.',
    image: getThematicImages('người dân tham gia', galleryHappyPatient)[0] || galleryHappyPatient,
    images: getThematicImages('người dân tham gia', galleryHappyPatient)
  },
  {
    id: 'g4',
    category: 'địa phương',
    title: 'Hành trình vượt sông nước',
    description: 'Xe Vision Bus và đoàn y tế vượt phà mang trang thiết bị tới xã vùng sâu U Minh Thượng.',
    image: getThematicImages('địa phương', galleryBus)[0] || galleryBus,
    images: getThematicImages('địa phương', galleryBus)
  },
  {
    id: 'g5',
    category: 'hậu trường',
    title: 'Chuẩn bị từ hừng đông',
    description: 'Các điều dưỡng sắp xếp máy móc, thuốc nhỏ mắt sẵn sàng tiếp đón bà con từ 6 giờ sáng.',
    image: getThematicImages('hậu trường', galleryEyeTest)[0] || galleryEyeTest,
    images: getThematicImages('hậu trường', galleryEyeTest)
  },
  {
    id: 'g6',
    category: 'khoảnh khắc đáng nhớ',
    title: 'Sáng mắt - Sáng cả niềm tin',
    description: 'Bức ảnh lưu niệm xúc động cùng tập thể bà con xã đảo Lại Sơn, huyện Kiên Hải.',
    image: getThematicImages('khoảnh khắc đáng nhớ', galleryHappyPatient)[0] || galleryHappyPatient,
    images: getThematicImages('khoảnh khắc đáng nhớ', galleryHappyPatient)
  },
  {
    id: 'g7',
    category: 'khám và tầm soát',
    title: 'Tư vấn bệnh lý Glaucoma',
    description: 'Kiểm tra nhãn áp sớm giúp phòng tránh thiên đầu thống cho người lớn tuổi tại Giồng Riềng.',
    image: getThematicImages('khám và tầm soát', galleryEyeTest)[0] || galleryEyeTest,
    images: getThematicImages('khám và tầm soát', galleryEyeTest)
  },
  {
    id: 'g8',
    category: 'khoảnh khắc đáng nhớ',
    title: 'Niềm vui của người mẹ Khmer',
    description: 'Khám mắt và tặng quà cho đồng bào Khmer nghèo tại huyện Châu Thành.',
    image: getThematicImages('khoảnh khắc đáng nhớ', galleryHappyPatient)[0] || galleryHappyPatient,
    images: getThematicImages('khoảnh khắc đáng nhớ', galleryHappyPatient)
  }
];

// Section 07 - Báo chí nói gì về chúng tôi
export const pressItems: PressItem[] = [
  {
    id: 'p1',
    newspaperName: 'Báo Tuổi Trẻ',
    logo: 'Tuổi Trẻ',
    title: 'Chuyến xe "đặc biệt" mang lại ánh sáng cho hàng ngàn nông dân nghèo Kiên Giang',
    summary: 'Hành trình của chiếc xe Vision Bus bền bỉ đi qua các vùng nông thôn hẻo lánh, mang công nghệ khúc xạ và phẫu thuật Phaco hiện đại nhất hỗ trợ bà con nghèo tìm lại ánh mắt rạng ngời.',
    date: '15/05/2026',
    image: pressPlaceholder,
    url: 'https://tuoitre.vn'
  },
  {
    id: 'p2',
    newspaperName: 'Báo Sức Khỏe & Đời Sống',
    logo: 'Sức Khỏe & Đời Sống',
    title: 'Mô hình xe khám mắt lưu động Vision Bus: Trải nghiệm nhãn khoa 5 sao ngay tại quê nhà',
    summary: 'Đánh giá cao mô hình tích hợp thiết bị nhãn khoa cầm tay chuẩn châu Âu, xe lưu động giải quyết bài toán tiếp cận y tế chất lượng cao cho vùng đồng bằng sông Cửu Long.',
    date: '02/06/2026',
    image: pressPlaceholder,
    url: 'https://suckhoedoisong.vn'
  },
  {
    id: 'p3',
    newspaperName: 'Báo Kiên Giang',
    logo: 'Báo Kiên Giang',
    title: 'Bệnh viện Mắt Sài Gòn Kiên Giang tiếp tục nhân rộng hành trình Vision Bus năm 2026',
    summary: 'Nghị quyết đẩy mạnh chăm sóc sức khỏe ban đầu, mang xe Vision Bus đến 100% xã đảo và vùng sâu vùng xa trong năm, hướng tới mục tiêu xóa mù lòa học đường và đục thủy tinh thể.',
    date: '28/06/2026',
    image: pressPlaceholder,
    url: 'https://baokiengiang.vn'
  }
];

// Section 08 - Trạm dừng kế tiếp (Timeline)
export const stationsTimeline: TimelineStation[] = [
  {
    id: 'st1',
    date: '15/07/2026',
    location: 'Trạm Y tế Xã Thạnh Lộc, Huyện Giồng Riềng',
    province: 'Kiên Giang',
    details: 'Khám sàng lọc đục thủy tinh thể, đo khúc xạ miễn phí học sinh tiểu học, tặng 100 suất kính thuốc.',
    status: 'current',
    slotsAvailable: 120
  },
  {
    id: 'st2',
    date: '22/07/2026',
    location: 'Ủy ban Nhân dân Xã Vĩnh Hòa Hiệp, Huyện Châu Thành',
    province: 'Kiên Giang',
    details: 'Đo khám thị lực, soi đáy mắt tầm soát bệnh võng mạc tiểu đường ở người cao tuổi, tư vấn dinh dưỡng nhãn khoa.',
    status: 'upcoming',
    slotsAvailable: 150
  },
  {
    id: 'st3',
    date: '05/08/2026',
    location: 'Trạm Y tế Xã An Minh Bắc, Huyện U Minh Thượng',
    province: 'Kiên Giang',
    details: 'Khám tầm soát mù lòa cộng đồng, đăng ký phẫu thuật đục thủy tinh thể miễn phí / hỗ trợ 70% bảo hiểm y tế.',
    status: 'upcoming',
    slotsAvailable: 200
  },
  {
    id: 'st4',
    date: '18/08/2026',
    location: 'Trung tâm Văn hóa Xã Lại Sơn, Huyện Đảo Kiên Hải',
    province: 'Kiên Giang (Xã đảo)',
    details: 'Đặc biệt vượt biển mang xe và đoàn y sĩ ra đảo xa, tầm soát mắt toàn diện cho ngư dân bám biển.',
    status: 'upcoming',
    slotsAvailable: 250
  }
];
