export type ElementCategoryId =
  | 'phi-kim'
  | 'khi-hiem'
  | 'kim-loai-kiem'
  | 'kim-loai-kiem-tho'
  | 'kim-loai-khac'
  | 'a-kim'
  | 'halogen';

export type PosterPaletteId = 'academic' | 'textbook' | 'monochrome';

export interface ElementCategoryMeta {
  id: ElementCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  palettes: Record<
    PosterPaletteId,
    {
      bg: string;
      border: string;
      text: string;
      accent: string;
      swatch: string;
      darkBg: string;
      darkBorder: string;
      darkText: string;
    }
  >;
}

export interface ChemicalElement {
  z: number;
  symbol: string;
  iupacName: string;
  vietnameseName?: string;
  /** Exact textbook display string (using Vietnamese decimal comma, e.g. "35,5") */
  massDisplay: string;
  massNumber: number;
  period: 1 | 2 | 3 | 4;
  groupA: 'IA' | 'IIA' | 'IIIA' | 'IVA' | 'VA' | 'VIA' | 'VIIA' | 'VIIIA';
  /** Column index (1-8) in compact 8-group wall layout */
  col8: number;
  /** Column index (1-18) in full 18-column periodic layout */
  col18: number;
  category: ElementCategoryId;
  state25C: 'Rắn' | 'Khí';
  shells: number[];
  electronConfig: string;
  electronegativity: string;
  valence: string;
  pronunciation: string;
  speechText: string;
  discoveryYear: string;
  summary: string;
  applications: string[];
  textbookNote?: string;
}

export const CATEGORIES: ElementCategoryMeta[] = [
  {
    id: 'kim-loai-kiem',
    label: 'Kim loại kiềm',
    shortLabel: 'KL kiềm',
    description: 'Nhóm IA (trừ H) — mềm, nhẹ, phản ứng mạnh với nước.',
    palettes: {
      academic: {
        bg: '#FBF1EF',
        border: '#DFB6AE',
        text: '#5A2720',
        accent: '#B94A3B',
        swatch: '#C85A4B',
        darkBg: '#32201E',
        darkBorder: '#7D423A',
        darkText: '#F8D8D2',
      },
      textbook: {
        bg: '#F8EEF0',
        border: '#D6B2BC',
        text: '#5B2B39',
        accent: '#9D5368',
        swatch: '#A75E72',
        darkBg: '#312025',
        darkBorder: '#7C4B5A',
        darkText: '#F2D6DE',
      },
      monochrome: {
        bg: '#FFFFFF',
        border: '#36393F',
        text: '#141619',
        accent: '#141619',
        swatch: '#1F2227',
        darkBg: '#23282E',
        darkBorder: '#9AA3AD',
        darkText: '#F3F5F7',
      },
    },
  },
  {
    id: 'kim-loai-kiem-tho',
    label: 'Kim loại kiềm thổ',
    shortLabel: 'KL kiềm thổ',
    description: 'Nhóm IIA — kim loại nhẹ, dẫn điện tốt, tạo hợp chất trong tự nhiên.',
    palettes: {
      academic: {
        bg: '#FBF5EA',
        border: '#DFC798',
        text: '#5A4117',
        accent: '#B47E22',
        swatch: '#C48E2E',
        darkBg: '#302819',
        darkBorder: '#7F6532',
        darkText: '#F4E3BC',
      },
      textbook: {
        bg: '#F9F2EC',
        border: '#D8BCA3',
        text: '#5C3B1F',
        accent: '#A66F3E',
        swatch: '#B07845',
        darkBg: '#30241A',
        darkBorder: '#7E5D3F',
        darkText: '#F0DEC9',
      },
      monochrome: {
        bg: '#F9F9F8',
        border: '#4D5158',
        text: '#141619',
        accent: '#2D3138',
        swatch: '#4D5158',
        darkBg: '#262C33',
        darkBorder: '#8D96A0',
        darkText: '#EFF2F5',
      },
    },
  },
  {
    id: 'kim-loai-khac',
    label: 'Kim loại khác',
    shortLabel: 'KL khác',
    description: 'Kim loại nhẹ bền, phổ biến trong xây dựng và đời sống.',
    palettes: {
      academic: {
        bg: '#F0F4F8',
        border: '#B8CBE0',
        text: '#223B59',
        accent: '#3B6D9E',
        swatch: '#497BAE',
        darkBg: '#1D2935',
        darkBorder: '#496E92',
        darkText: '#D2E2F2',
      },
      textbook: {
        bg: '#F1EFF4',
        border: '#C6BCD4',
        text: '#3A2E52',
        accent: '#6F5B94',
        swatch: '#7B679F',
        darkBg: '#252130',
        darkBorder: '#645480',
        darkText: '#DFD8EC',
      },
      monochrome: {
        bg: '#F3F3F1',
        border: '#5E626A',
        text: '#141619',
        accent: '#3E424A',
        swatch: '#6A6E76',
        darkBg: '#2A3038',
        darkBorder: '#858E99',
        darkText: '#ECEFF2',
      },
    },
  },
  {
    id: 'a-kim',
    label: 'Á kim',
    shortLabel: 'Á kim',
    description: 'Có tính chất trung gian giữa kim loại và phi kim, dùng làm bán dẫn.',
    palettes: {
      academic: {
        bg: '#EEF7F5',
        border: '#A9CFC7',
        text: '#1A4B42',
        accent: '#2D7D6E',
        swatch: '#368C7B',
        darkBg: '#1A2D2A',
        darkBorder: '#447A70',
        darkText: '#CBEAE4',
      },
      textbook: {
        bg: '#EFF4F2',
        border: '#B7CBC3',
        text: '#234439',
        accent: '#4F7E6D',
        swatch: '#5A8978',
        darkBg: '#1D2B27',
        darkBorder: '#4C7466',
        darkText: '#D0E4DC',
      },
      monochrome: {
        bg: '#EEEEEB',
        border: '#686D75',
        text: '#141619',
        accent: '#4B4F57',
        swatch: '#80858D',
        darkBg: '#2E343C',
        darkBorder: '#7D8690',
        darkText: '#E8ECEF',
      },
    },
  },
  {
    id: 'phi-kim',
    label: 'Phi kim',
    shortLabel: 'Phi kim',
    description: 'Các nguyên tố thiết yếu tạo nên nước, không khí và sự sống.',
    palettes: {
      academic: {
        bg: '#F0F6EE',
        border: '#B7CFAF',
        text: '#25471D',
        accent: '#4A7F3C',
        swatch: '#558E46',
        darkBg: '#1E2B1C',
        darkBorder: '#4E7545',
        darkText: '#D4E8CE',
      },
      textbook: {
        bg: '#F5F0F4',
        border: '#CEB4C7',
        text: '#4F2B46',
        accent: '#7A4B6B',
        swatch: '#8D5B7E',
        darkBg: '#2B2028',
        darkBorder: '#7C5470',
        darkText: '#EBD7E5',
      },
      monochrome: {
        bg: '#FAFAF9',
        border: '#44484F',
        text: '#141619',
        accent: '#282C32',
        swatch: '#393D44',
        darkBg: '#242A30',
        darkBorder: '#919AA4',
        darkText: '#F0F2F5',
      },
    },
  },
  {
    id: 'halogen',
    label: 'Halogen',
    shortLabel: 'Halogen',
    description: 'Nhóm VIIA — phi kim hoạt động hóa học mạnh, dễ tạo muối.',
    palettes: {
      academic: {
        bg: '#F4F1FA',
        border: '#C5B6E2',
        text: '#392661',
        accent: '#6B4DA3',
        swatch: '#785BB0',
        darkBg: '#262033',
        darkBorder: '#69538F',
        darkText: '#E0D6F2',
      },
      textbook: {
        bg: '#F0F3F7',
        border: '#B7C5D8',
        text: '#263C57',
        accent: '#4E6E96',
        swatch: '#5B7BA3',
        darkBg: '#1F2833',
        darkBorder: '#506B8C',
        darkText: '#D5E0ED',
      },
      monochrome: {
        bg: '#F6F6F4',
        border: '#555A62',
        text: '#141619',
        accent: '#34383F',
        swatch: '#555A62',
        darkBg: '#282E35',
        darkBorder: '#8A939E',
        darkText: '#EDF0F3',
      },
    },
  },
  {
    id: 'khi-hiem',
    label: 'Khí hiếm',
    shortLabel: 'Khí hiếm',
    description: 'Nhóm VIIIA — lớp electron ngoài cùng bão hòa, rất bền vững.',
    palettes: {
      academic: {
        bg: '#EEF4F9',
        border: '#B4CAE0',
        text: '#1F4263',
        accent: '#3471A8',
        swatch: '#4280B8',
        darkBg: '#1C2833',
        darkBorder: '#477299',
        darkText: '#CFE2F2',
      },
      textbook: {
        bg: '#F3F2F0',
        border: '#C8C3BA',
        text: '#3E3A33',
        accent: '#736C60',
        swatch: '#80796D',
        darkBg: '#272623',
        darkBorder: '#6B665D',
        darkText: '#E3E0D9',
      },
      monochrome: {
        bg: '#FFFFFF',
        border: '#7A7F87',
        text: '#141619',
        accent: '#545860',
        swatch: '#9499A1',
        darkBg: '#2B3138',
        darkBorder: '#7E8791',
        darkText: '#E9EDF0',
      },
    },
  },
];

export const CATEGORY_MAP: Record<ElementCategoryId, ElementCategoryMeta> = CATEGORIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ElementCategoryId, ElementCategoryMeta>
);

/**
 * Exact 20 elements matching the attached Vietnamese textbook table
 * ("Kết nối tri thức với cuộc sống")
 */
export const ELEMENTS: ChemicalElement[] = [
  {
    z: 1,
    symbol: 'H',
    iupacName: 'hydrogen',
    massDisplay: '1',
    massNumber: 1,
    period: 1,
    groupA: 'IA',
    col8: 1,
    col18: 1,
    category: 'phi-kim',
    state25C: 'Khí',
    shells: [1],
    electronConfig: '1s¹',
    electronegativity: '2,20',
    valence: 'I',
    pronunciation: '/ˈhaɪ.drə.dʒən/',
    speechText: 'hydrogen',
    discoveryYear: '1766',
    summary: 'Nguyên tố nhẹ nhất và phổ biến nhất trong vũ trụ, cấu tạo nên nước và mọi hợp chất hữu cơ.',
    applications: [
      'Thành phần chính của phân tử nước (H₂O).',
      'Nguyên liệu sản xuất amoniac (NH₃) làm phân bón.',
      'Nhiên liệu sạch cho pin nhiên liệu và tên lửa.',
    ],
  },
  {
    z: 2,
    symbol: 'He',
    iupacName: 'helium',
    massDisplay: '4',
    massNumber: 4,
    period: 1,
    groupA: 'VIIIA',
    col8: 8,
    col18: 18,
    category: 'khi-hiem',
    state25C: 'Khí',
    shells: [2],
    electronConfig: '1s²',
    electronegativity: '—',
    valence: '0',
    pronunciation: '/ˈhiː.li.əm/',
    speechText: 'helium',
    discoveryYear: '1868',
    summary: 'Khí hiếm nhẹ, không màu, không mùi và hoàn toàn không cháy, rất an toàn khi bơm bóng.',
    applications: [
      'Bơm khinh khí cầu, bóng bay an toàn hơn hydrogen.',
      'Làm lạnh siêu dẫn trong máy chụp cộng hưởng từ (MRI).',
      'Pha khí lặn biển sâu giúp thợ lặn hít thở an toàn.',
    ],
  },
  {
    z: 3,
    symbol: 'Li',
    iupacName: 'lithium',
    massDisplay: '7',
    massNumber: 7,
    period: 2,
    groupA: 'IA',
    col8: 1,
    col18: 1,
    category: 'kim-loai-kiem',
    state25C: 'Rắn',
    shells: [2, 1],
    electronConfig: '1s² 2s¹',
    electronegativity: '0,98',
    valence: 'I',
    pronunciation: '/ˈlɪθ.i.əm/',
    speechText: 'lithium',
    discoveryYear: '1817',
    summary: 'Kim loại nhẹ nhất trong các chất rắn, mềm đến mức có thể cắt bằng dao và dễ bị oxi hóa trong không khí.',
    applications: [
      'Sản xuất pin sạc lithium-ion cho điện thoại, laptop, xe điện.',
      'Chế tạo hợp kim siêu nhẹ dùng trong hàng không.',
      'Dùng trong một số loại gốm chịu nhiệt và kính chuyên dụng.',
    ],
  },
  {
    z: 4,
    symbol: 'Be',
    iupacName: 'beryllium',
    massDisplay: '9',
    massNumber: 9,
    period: 2,
    groupA: 'IIA',
    col8: 2,
    col18: 2,
    category: 'kim-loai-kiem-tho',
    state25C: 'Rắn',
    shells: [2, 2],
    electronConfig: '1s² 2s²',
    electronegativity: '1,57',
    valence: 'II',
    pronunciation: '/bəˈrɪl.i.əm/',
    speechText: 'beryllium',
    discoveryYear: '1798',
    summary: 'Kim loại nhẹ, cứng và chịu nhiệt cao; có mặt trong các tinh thể ngọc lục bảo tự nhiên.',
    applications: [
      'Hợp kim với đồng làm dụng cụ không phát tia lửa điện.',
      'Chế tạo cửa sổ xuyên tia X trong thiết bị y tế.',
      'Vật liệu gương và khung nhẹ cho kính thiên văn vũ trụ.',
    ],
  },
  {
    z: 5,
    symbol: 'B',
    iupacName: 'boron',
    massDisplay: '11',
    massNumber: 11,
    period: 2,
    groupA: 'IIIA',
    col8: 3,
    col18: 13,
    category: 'a-kim',
    state25C: 'Rắn',
    shells: [2, 3],
    electronConfig: '1s² 2s² 2p¹',
    electronegativity: '2,04',
    valence: 'III',
    pronunciation: '/ˈbɔː.rɒn/',
    speechText: 'boron',
    discoveryYear: '1808',
    summary: 'Á kim có độ cứng rất cao, chịu nhiệt tốt và là nguyên tố vi lượng cần thiết cho thực vật.',
    applications: [
      'Sản xuất thủy tinh chịu nhiệt borosilicate dùng trong phòng thí nghiệm.',
      'Chế tạo sợi thủy tinh cách nhiệt và vật liệu composite.',
      'Bổ sung trong phân bón vi lượng giúp cây đậu trái tốt.',
    ],
  },
  {
    z: 6,
    symbol: 'C',
    iupacName: 'carbon',
    massDisplay: '12',
    massNumber: 12,
    period: 2,
    groupA: 'IVA',
    col8: 4,
    col18: 14,
    category: 'phi-kim',
    state25C: 'Rắn',
    shells: [2, 4],
    electronConfig: '1s² 2s² 2p²',
    electronegativity: '2,55',
    valence: 'II, IV',
    pronunciation: '/ˈkɑː.bən/',
    speechText: 'carbon',
    discoveryYear: 'Thời cổ đại',
    summary: 'Nền tảng của mọi sự sống trên Trái Đất; tồn tại ở nhiều dạng thù hình như kim cương, than chì và than đá.',
    applications: [
      'Ruột bút chì (than chì) và điện cực pin.',
      'Kim cương dùng làm trang sức và mũi khoan cắt siêu cứng.',
      'Than hoạt tính lọc sạch nước uống và không khí.',
    ],
  },
  {
    z: 7,
    symbol: 'N',
    iupacName: 'nitrogen',
    massDisplay: '14',
    massNumber: 14,
    period: 2,
    groupA: 'VA',
    col8: 5,
    col18: 15,
    category: 'phi-kim',
    state25C: 'Khí',
    shells: [2, 5],
    electronConfig: '1s² 2s² 2p³',
    electronegativity: '3,04',
    valence: 'III, V',
    pronunciation: '/ˈnaɪ.trə.dʒən/',
    speechText: 'nitrogen',
    discoveryYear: '1772',
    summary: 'Chiếm khoảng 78% thể tích khí quyển Trái Đất, có mặt trong protein và DNA của mọi sinh vật.',
    applications: [
      'Sản xuất phân đạm giúp cây trồng phát triển xanh tốt.',
      'Bơm vào bao bì thực phẩm để bảo quản tươi lâu.',
      'Nitơ lỏng dùng cấp đông nhanh và bảo quản mẫu sinh học.',
    ],
  },
  {
    z: 8,
    symbol: 'O',
    iupacName: 'oxygen',
    massDisplay: '16',
    massNumber: 16,
    period: 2,
    groupA: 'VIA',
    col8: 6,
    col18: 16,
    category: 'phi-kim',
    state25C: 'Khí',
    shells: [2, 6],
    electronConfig: '1s² 2s² 2p⁴',
    electronegativity: '3,44',
    valence: 'II',
    pronunciation: '/ˈɒk.sɪ.dʒən/',
    speechText: 'oxygen',
    discoveryYear: '1774',
    summary: 'Chiếm khoảng 21% không khí, duy trì sự hô hấp của sinh vật và sự cháy của nhiên liệu.',
    applications: [
      'Hỗ trợ hô hấp trong bệnh viện, máy bay và thợ lặn.',
      'Thành phần của nước và lớp ozon (O₃) chắn tia cực tím.',
      'Dùng trong đèn xì hàn cắt kim loại nhiệt độ cao.',
    ],
  },
  {
    z: 9,
    symbol: 'F',
    iupacName: 'fluorine',
    massDisplay: '19',
    massNumber: 19,
    period: 2,
    groupA: 'VIIA',
    col8: 7,
    col18: 17,
    category: 'halogen',
    state25C: 'Khí',
    shells: [2, 7],
    electronConfig: '1s² 2s² 2p⁵',
    electronegativity: '3,98',
    valence: 'I',
    pronunciation: '/ˈflʊə.riːn/',
    speechText: 'fluorine',
    discoveryYear: '1886',
    summary: 'Phi kim hoạt động mạnh nhất và có độ âm điện lớn nhất trong toàn bộ bảng tuần hoàn.',
    applications: [
      'Hợp chất fluoride trong kem đánh răng giúp bảo vệ men răng.',
      'Sản xuất lớp chống dính Teflon cho chảo nấu ăn.',
      'Ứng dụng trong công nghiệp khắc thủy tinh và làm lạnh.',
    ],
  },
  {
    z: 10,
    symbol: 'Ne',
    iupacName: 'neon',
    massDisplay: '20',
    massNumber: 20,
    period: 2,
    groupA: 'VIIIA',
    col8: 8,
    col18: 18,
    category: 'khi-hiem',
    state25C: 'Khí',
    shells: [2, 8],
    electronConfig: '1s² 2s² 2p⁶',
    electronegativity: '—',
    valence: '0',
    pronunciation: '/ˈniː.ɒn/',
    speechText: 'neon',
    discoveryYear: '1898',
    summary: 'Khí hiếm không màu ở điều kiện thường, phát ra ánh sáng đỏ cam rực rỡ khi có dòng điện chạy qua.',
    applications: [
      'Làm đèn bảng hiệu neon phát sáng vào ban đêm.',
      'Đèn báo hiệu điện áp và đèn chỉ thị trong thiết bị điện.',
      'Chất làm lạnh cryogenic trong nghiên cứu vật lý.',
    ],
  },
  {
    z: 11,
    symbol: 'Na',
    iupacName: 'sodium',
    vietnameseName: 'natri',
    massDisplay: '23',
    massNumber: 23,
    period: 3,
    groupA: 'IA',
    col8: 1,
    col18: 1,
    category: 'kim-loai-kiem',
    state25C: 'Rắn',
    shells: [2, 8, 1],
    electronConfig: '1s² 2s² 2p⁶ 3s¹',
    electronegativity: '0,93',
    valence: 'I',
    pronunciation: '/ˈsəʊ.di.əm/',
    speechText: 'sodium',
    discoveryYear: '1807',
    summary: 'Kim loại kiềm mềm, màu trắng bạc, phản ứng rất mạnh với nước và cháy tạo ngọn lửa vàng đặc trưng.',
    applications: [
      'Thành phần của muối ăn (NaCl) thiết yếu hằng ngày.',
      'Hợp chất NaOH dùng sản xuất xà phòng, giấy và dệt nhuộm.',
      'Baking soda (NaHCO₃) dùng trong làm bánh và tẩy rửa nhẹ.',
    ],
  },
  {
    z: 12,
    symbol: 'Mg',
    iupacName: 'magnesium',
    massDisplay: '24',
    massNumber: 24,
    period: 3,
    groupA: 'IIA',
    col8: 2,
    col18: 2,
    category: 'kim-loai-kiem-tho',
    state25C: 'Rắn',
    shells: [2, 8, 2],
    electronConfig: '1s² 2s² 2p⁶ 3s²',
    electronegativity: '1,31',
    valence: 'II',
    pronunciation: '/mæɡˈniː.zi.əm/',
    speechText: 'magnesium',
    discoveryYear: '1755',
    summary: 'Kim loại nhẹ màu trắng bạc, cháy sáng chói trong không khí; có mặt ở trung tâm phân tử diệp lục.',
    applications: [
      'Chế tạo hợp kim nhẹ cho khung xe, vỏ máy ảnh và laptop.',
      'Thành phần trung tâm của chất diệp lục giúp cây quang hợp.',
      'Pháo sáng, pháo hoa và thuốc kháng axit dạ dày.',
    ],
  },
  {
    z: 13,
    symbol: 'Al',
    iupacName: 'aluminium',
    vietnameseName: 'nhôm',
    massDisplay: '27',
    massNumber: 27,
    period: 3,
    groupA: 'IIIA',
    col8: 3,
    col18: 13,
    category: 'kim-loai-khac',
    state25C: 'Rắn',
    shells: [2, 8, 3],
    electronConfig: '1s² 2s² 2p⁶ 3s² 3p¹',
    electronegativity: '1,61',
    valence: 'III',
    pronunciation: '/ˌæl.jʊˈmɪn.i.əm/',
    speechText: 'aluminium',
    discoveryYear: '1825',
    summary: 'Kim loại phổ biến nhất trong vỏ Trái Đất; nhẹ, dẻo, dẫn điện tốt và có lớp màng oxit tự bảo vệ.',
    applications: [
      'Vỏ lon nước giải khát, giấy bạc bọc thực phẩm, nồi chảo.',
      'Khung cửa nhôm kính, dây dẫn điện cao thế trên không.',
      'Vật liệu chủ yếu chế tạo thân máy bay và tàu cao tốc.',
    ],
  },
  {
    z: 14,
    symbol: 'Si',
    iupacName: 'silicon',
    massDisplay: '28',
    massNumber: 28,
    period: 3,
    groupA: 'IVA',
    col8: 4,
    col18: 14,
    category: 'a-kim',
    state25C: 'Rắn',
    shells: [2, 8, 4],
    electronConfig: '1s² 2s² 2p⁶ 3s² 3p²',
    electronegativity: '1,90',
    valence: 'IV',
    pronunciation: '/ˈsɪl.ɪ.kən/',
    speechText: 'silicon',
    discoveryYear: '1824',
    summary: 'Nguyên tố phổ biến thứ hai trong vỏ Trái Đất (sau oxygen), có mặt nhiều trong cát thạch anh.',
    applications: [
      'Vật liệu bán dẫn cốt lõi làm chip máy tính và điện thoại.',
      'Chế tạo tấm pin năng lượng mặt trời.',
      'SiO₂ (cát) là nguyên liệu nấu thủy tinh, làm bê tông.',
    ],
  },
  {
    z: 15,
    symbol: 'P',
    iupacName: 'phosphorus',
    massDisplay: '31',
    massNumber: 31,
    period: 3,
    groupA: 'VA',
    col8: 5,
    col18: 15,
    category: 'phi-kim',
    state25C: 'Rắn',
    shells: [2, 8, 5],
    electronConfig: '1s² 2s² 2p⁶ 3s² 3p³',
    electronegativity: '2,19',
    valence: 'III, V',
    pronunciation: '/ˈfɒs.fər.əs/',
    speechText: 'phosphorus',
    discoveryYear: '1669',
    summary: 'Phi kim đóng vai trò quan trọng trong xương, răng, ATP và phân tử mang thông tin di truyền DNA.',
    applications: [
      'Phốt pho đỏ dùng làm dải quẹt trên bao diêm an toàn.',
      'Sản xuất phân lân giúp rễ cây khỏe và ra hoa đều.',
      'Cấu tạo xương, răng và màng tế bào ở người và động vật.',
    ],
  },
  {
    z: 16,
    symbol: 'S',
    iupacName: 'sulfur',
    vietnameseName: 'lưu huỳnh',
    massDisplay: '32',
    massNumber: 32,
    period: 3,
    groupA: 'VIA',
    col8: 6,
    col18: 16,
    category: 'phi-kim',
    state25C: 'Rắn',
    shells: [2, 8, 6],
    electronConfig: '1s² 2s² 2p⁶ 3s² 3p⁴',
    electronegativity: '2,58',
    valence: 'II, IV, VI',
    pronunciation: '/ˈsʌl.fər/',
    speechText: 'sulfur',
    discoveryYear: 'Thời cổ đại',
    summary: 'Chất rắn màu vàng tươi, dễ cháy, thường gặp quanh miệng núi lửa và trong nhiều khoáng vật tự nhiên.',
    applications: [
      'Sản xuất axit sulfuric (H₂SO₄) — hóa chất nền tảng của công nghiệp.',
      'Lưu hóa cao su để làm lốp xe bền chắc, đàn hồi hơn.',
      'Thành phần trong thuốc bôi ngoài da và thuốc bảo vệ thực vật.',
    ],
  },
  {
    z: 17,
    symbol: 'Cl',
    iupacName: 'chlorine',
    massDisplay: '35,5',
    massNumber: 35.5,
    period: 3,
    groupA: 'VIIA',
    col8: 7,
    col18: 17,
    category: 'halogen',
    state25C: 'Khí',
    shells: [2, 8, 7],
    electronConfig: '1s² 2s² 2p⁶ 3s² 3p⁵',
    electronegativity: '3,16',
    valence: 'I',
    pronunciation: '/ˈklɔː.riːn/',
    speechText: 'chlorine',
    discoveryYear: '1774',
    summary: 'Khí màu vàng lục, mùi hắc và có tính oxi hóa mạnh, có khả năng diệt khuẩn rất hiệu quả.',
    applications: [
      'Khử trùng nước sinh hoạt và nước hồ bơi.',
      'Sản xuất nước Javen (chất tẩy trắng và sát khuẩn).',
      'Nguyên liệu sản xuất nhựa PVC làm ống nước, dây điện.',
    ],
    textbookNote:
      'Trong SGK, khối lượng nguyên tử của chlorine được giữ ở mức 35,5 amu (không làm tròn) do có hai đồng vị phổ biến là Cl-35 (~75%) và Cl-37 (~25%).',
  },
  {
    z: 18,
    symbol: 'Ar',
    iupacName: 'argon',
    massDisplay: '40',
    massNumber: 40,
    period: 3,
    groupA: 'VIIIA',
    col8: 8,
    col18: 18,
    category: 'khi-hiem',
    state25C: 'Khí',
    shells: [2, 8, 8],
    electronConfig: '1s² 2s² 2p⁶ 3s² 3p⁶',
    electronegativity: '—',
    valence: '0',
    pronunciation: '/ˈɑː.ɡɒn/',
    speechText: 'argon',
    discoveryYear: '1894',
    summary: 'Khí hiếm phổ biến nhất trong khí quyển Trái Đất (khoảng 0,93%), rất trơ và không phản ứng khi đun nóng.',
    applications: [
      'Bơm vào bóng đèn sợi đốt giúp dây tóc không bị cháy.',
      'Tạo môi trường khí trơ bảo vệ mối hàn kim loại chất lượng cao.',
      'Bơm giữa hai lớp kính cửa sổ cách nhiệt, cách âm.',
    ],
    textbookNote:
      'Lưu ý thú vị: Argon (Z = 18) có khối lượng nguyên tử 40 amu, lớn hơn cả potassium đứng ngay sau nó (Z = 19, 39 amu).',
  },
  {
    z: 19,
    symbol: 'K',
    iupacName: 'potassium',
    vietnameseName: 'kali',
    massDisplay: '39',
    massNumber: 39,
    period: 4,
    groupA: 'IA',
    col8: 1,
    col18: 1,
    category: 'kim-loai-kiem',
    state25C: 'Rắn',
    shells: [2, 8, 8, 1],
    electronConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹',
    electronegativity: '0,82',
    valence: 'I',
    pronunciation: '/pəˈtæs.i.əm/',
    speechText: 'potassium',
    discoveryYear: '1807',
    summary: 'Kim loại kiềm rất hoạt động, phản ứng mãnh liệt với nước và đóng vai trò quan trọng trong cơ thể sống.',
    applications: [
      'Sản xuất phân kali giúp cây chắc thân, tăng sức chống chịu.',
      'Có nhiều trong chuối, khoai tây, giúp điều hòa nhịp tim và cơ bắp.',
      'Dùng trong một số loại thủy tinh quang học và xà phòng mềm.',
    ],
    textbookNote:
      'Dù đứng sau argon (Z = 18, 40 amu), potassium có Z = 19 với khối lượng nguyên tử là 39 amu — bảng tuần hoàn sắp xếp theo số hiệu nguyên tử Z tăng dần.',
  },
  {
    z: 20,
    symbol: 'Ca',
    iupacName: 'calcium',
    massDisplay: '40',
    massNumber: 40,
    period: 4,
    groupA: 'IIA',
    col8: 2,
    col18: 2,
    category: 'kim-loai-kiem-tho',
    state25C: 'Rắn',
    shells: [2, 8, 8, 2],
    electronConfig: '1s² 2s² 2p⁶ 3s² 3p⁶ 4s²',
    electronegativity: '1,00',
    valence: 'II',
    pronunciation: '/ˈkæl.si.əm/',
    speechText: 'calcium',
    discoveryYear: '1808',
    summary: 'Kim loại kiềm thổ cần thiết cho hệ xương răng chắc khỏe và là thành phần chính của đá vôi, san hô.',
    applications: [
      'Cấu tạo xương, răng ở người và vỏ trứng, vỏ sò ốc.',
      'Đá vôi (CaCO₃) sản xuất xi măng, vôi xây dựng và phấn viết bảng.',
      'Có nhiều trong sữa, phô mai, rau xanh đậm giúp phát triển chiều cao.',
    ],
  },
];

export const GROUPS_8 = [
  { col: 1, label: 'IA', sub: '1' },
  { col: 2, label: 'IIA', sub: '2' },
  { col: 3, label: 'IIIA', sub: '13' },
  { col: 4, label: 'IVA', sub: '14' },
  { col: 5, label: 'VA', sub: '15' },
  { col: 6, label: 'VIA', sub: '16' },
  { col: 7, label: 'VIIA', sub: '17' },
  { col: 8, label: 'VIIIA', sub: '18' },
] as const;

export const PERIODS = [1, 2, 3, 4] as const;

export function getElementFullLabel(el: ChemicalElement): string {
  return el.vietnameseName ? `${el.iupacName} (${el.vietnameseName})` : el.iupacName;
}

/** Escape text safely for SVG export */
function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Generates a crisp, self-contained vector SVG poster file (A3 landscape ratio 420:297)
 * that students and teachers can download and take directly to a print shop.
 */
export function buildPosterSvg(options: {
  title: string;
  subtitle: string;
  palette: PosterPaletteId;
  showShells: boolean;
  showVietnamese: boolean;
  showState: boolean;
  layoutMode: '8-groups' | '18-cols';
}): string {
  const { title, subtitle, palette, showShells, showVietnamese, showState, layoutMode } = options;
  const W = 1680;
  const H = 1188;
  const padX = 68;
  const headerTop = 58;
  const gridTop = 216;
  const gridLeft = padX + 70;
  const gridRight = W - padX;
  const legendTop = 1006;

  const numCols = layoutMode === '8-groups' ? 8 : 18;
  const gap = layoutMode === '8-groups' ? 14 : 6;
  const cellW = (gridRight - gridLeft - gap * (numCols - 1)) / numCols;
  const cellH = 164;
  const rowGap = 14;

  const bg = palette === 'monochrome' ? '#FFFFFF' : '#FCFBF8';
  const titleColor = '#1B1D21';
  const accentColor = palette === 'textbook' ? '#7A4B6B' : palette === 'academic' ? '#2A557A' : '#1B1D21';
  const ruleColor = palette === 'monochrome' ? '#22262C' : '#D9D4CB';

  const groupHeaders =
    layoutMode === '8-groups'
      ? GROUPS_8.map((g, i) => {
          const x = gridLeft + i * (cellW + gap) + cellW / 2;
          return `
            <text x="${x}" y="${gridTop - 26}" text-anchor="middle" font-family="Plus Jakarta Sans, Be Vietnam Pro, sans-serif" font-size="19" font-weight="700" fill="${accentColor}">${g.label}</text>
            <text x="${x}" y="${gridTop - 8}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#5A5F68">Cột ${g.sub}</text>
          `;
        }).join('')
      : Array.from({ length: 18 }, (_, i) => {
          const col = i + 1;
          const x = gridLeft + i * (cellW + gap) + cellW / 2;
          const gMatch = GROUPS_8.find((g) => Number(g.sub) === col);
          return `
            <text x="${x}" y="${gridTop - 24}" text-anchor="middle" font-family="Plus Jakarta Sans, Be Vietnam Pro, sans-serif" font-size="13" font-weight="700" fill="${gMatch ? accentColor : '#9499A1'}">${gMatch ? gMatch.label : ''}</text>
            <text x="${x}" y="${gridTop - 8}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#686D75">${col}</text>
          `;
        }).join('');

  const periodLabels = PERIODS.map((p, rIdx) => {
    const y = gridTop + rIdx * (cellH + rowGap) + cellH / 2;
    return `
      <text x="${padX + 26}" y="${y - 6}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#6A6E76">CK</text>
      <text x="${padX + 26}" y="${y + 18}" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="700" fill="${accentColor}">${p}</text>
    `;
  }).join('');

  const tiles = ELEMENTS.map((el) => {
    const colIdx = (layoutMode === '8-groups' ? el.col8 : el.col18) - 1;
    const rowIdx = el.period - 1;
    const x = gridLeft + colIdx * (cellW + gap);
    const y = gridTop + rowIdx * (cellH + rowGap);
    const cat = CATEGORY_MAP[el.category].palettes[palette];
    const isNarrow = layoutMode === '18-cols';

    const symbolSize = isNarrow ? 28 : 48;
    const nameSize = isNarrow ? 10 : 14;
    const zSize = isNarrow ? 12 : 17;
    const massSize = isNarrow ? 10 : 14;
    const vnLine =
      showVietnamese && el.vietnameseName && !isNarrow
        ? `<text x="${x + cellW / 2}" y="${y + 125}" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="12" fill="${cat.text}" opacity="0.82">(${escapeXml(el.vietnameseName)})</text>`
        : '';
    const shellLine =
      showShells && !isNarrow
        ? `<text x="${x + 12}" y="${y + cellH - 12}" font-family="IBM Plex Mono, monospace" font-size="11" fill="${cat.text}" opacity="0.78">${el.shells.join('·')}</text>`
        : '';
    const stateLine =
      showState && !isNarrow
        ? `<text x="${x + cellW - 12}" y="${y + cellH - 12}" text-anchor="end" font-family="Be Vietnam Pro, sans-serif" font-size="11" fill="${cat.text}" opacity="0.78">${el.state25C}</text>`
        : '';

    return `
      <g>
        <rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="8" fill="${cat.bg}" stroke="${cat.border}" stroke-width="${palette === 'monochrome' ? '1.8' : '1.4'}" />
        <rect x="${x + 1}" y="${y + 1}" width="${cellW - 2}" height="5" rx="3" fill="${cat.accent}" opacity="${palette === 'monochrome' ? '0.9' : '0.78'}" />
        <text x="${x + (isNarrow ? 6 : 12)}" y="${y + (isNarrow ? 21 : 29)}" font-family="IBM Plex Mono, monospace" font-size="${zSize}" font-weight="600" fill="${cat.text}">${el.z}</text>
        <text x="${x + cellW - (isNarrow ? 6 : 12)}" y="${y + (isNarrow ? 20 : 28)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="${massSize}" fill="${cat.text}" opacity="0.85">${escapeXml(el.massDisplay)}</text>
        <text x="${x + cellW / 2}" y="${y + (isNarrow ? 76 : 82)}" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="${symbolSize}" font-weight="800" fill="${cat.text}">${el.symbol}</text>
        <text x="${x + cellW / 2}" y="${y + (isNarrow ? 104 : 107)}" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="${nameSize}" font-weight="600" fill="${cat.text}">${escapeXml(el.iupacName)}</text>
        ${vnLine}
        ${shellLine}
        ${stateLine}
      </g>
    `;
  }).join('');

  const legendItems = CATEGORIES.map((cat, idx) => {
    const p = cat.palettes[palette];
    const colW = (W - padX * 2) / CATEGORIES.length;
    const x = padX + idx * colW;
    return `
      <g>
        <rect x="${x}" y="${legendTop + 14}" width="18" height="18" rx="4" fill="${p.bg}" stroke="${p.border}" stroke-width="1.5" />
        <rect x="${x}" y="${legendTop + 14}" width="18" height="5" rx="2" fill="${p.accent}" />
        <text x="${x + 26}" y="${legendTop + 28}" font-family="Be Vietnam Pro, sans-serif" font-size="14" font-weight="600" fill="#1B1D21">${escapeXml(cat.label)}</text>
      </g>
    `;
  }).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${bg}" />
  <rect x="28" y="28" width="${W - 56}" height="${H - 56}" rx="6" fill="none" stroke="${ruleColor}" stroke-width="1.5" />

  <!-- Header -->
  <text x="${padX}" y="${headerTop + 34}" font-family="Plus Jakarta Sans, Be Vietnam Pro, sans-serif" font-size="40" font-weight="800" fill="${titleColor}" letter-spacing="-0.02em">${escapeXml(title)}</text>
  <text x="${padX}" y="${headerTop + 68}" font-family="Be Vietnam Pro, sans-serif" font-size="19" fill="#5A5F68">${escapeXml(subtitle)}</text>
  <text x="${W - padX}" y="${headerTop + 36}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="600" fill="${accentColor}">Z = 1 – 20</text>
  <text x="${W - padX}" y="${headerTop + 64}" text-anchor="end" font-family="Be Vietnam Pro, sans-serif" font-size="14" fill="#5A5F68">Đơn vị khối lượng: amu · Chuẩn SGK Kết nối tri thức</text>
  <line x1="${padX}" y1="${headerTop + 90}" x2="${W - padX}" y2="${headerTop + 90}" stroke="${accentColor}" stroke-width="2" />

  <!-- Axis Labels -->
  ${groupHeaders}
  ${periodLabels}

  <!-- Periodic Grid -->
  ${tiles}

  <!-- Legend -->
  <line x1="${padX}" y1="${legendTop - 10}" x2="${W - padX}" y2="${legendTop - 10}" stroke="${ruleColor}" stroke-width="1.2" />
  ${legendItems}

  <!-- Footer notes -->
  <text x="${padX}" y="${H - 64}" font-family="Be Vietnam Pro, sans-serif" font-size="13.5" fill="#5A5F68">(1) Khối lượng nguyên tử trung bình làm tròn theo SGK (riêng chlorine lấy 35,5 amu). Thứ tự sắp xếp theo số hiệu nguyên tử Z tăng dần.</text>
  <text x="${W - padX}" y="${H - 64}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" fill="#5A5F68">A3 · 420 × 297 mm</text>
</svg>`;
}
