export const companyInfo = {
  name: 'Creativism Digital Marketing',
  tagline: 'Jagonya Digital Marketing',
  address: 'Jl. Perumahan Kenari Asri No.C7b, Losari, Sukoharjo, Kec. Ngaglik, Kab. Sleman, DIY 55581',
  phone: '+62 812 2222 7920',
  email: 'support@creativism.id',
  website: 'https://www.creativism.id',
  npwp: '0536107006542000',
  bank: 'Bank Central Asia (BCA)',
  accountNumber: '8611118716',
  accountName: 'Creativism Digital Marketing',
  ceo: 'Ahmad Thariq Syauqi',
  established: '2020',
  clients: '147+',
  projects: '200+',
  rating: '5.0',
  logoUrl: 'https://creativism.id/wp-content/smush-webp/2020/04/Icon-Logotype-Creativism-1-scaled.png.webp',
};

export const packages = {
  starter: {
    name: 'Starter',
    price: 'Rp 3.500.000/bulan',
    priceNumeric: 3500000,
    duration: 'Minimum 3 bulan',
    minMonths: 3,
    features: [
      'Audit SEO Dasar',
      'Optimasi On-Page (10 halaman)',
      'Riset Keyword (20 keywords)',
      'Content Optimization',
      'Monthly Report',
      'Technical SEO Basic',
    ],
    color: '#2982BA',
  },
  professional: {
    name: 'Professional',
    price: 'Rp 7.000.000/bulan',
    priceNumeric: 7000000,
    duration: 'Minimum 6 bulan',
    minMonths: 6,
    features: [
      'Semua fitur Starter',
      'Optimasi On-Page (25 halaman)',
      'Riset Keyword (50 keywords)',
      'Link Building (10 backlinks/bulan)',
      'Content Creation (4 artikel/bulan)',
      'Competitor Analysis',
      'Weekly Report',
    ],
    color: '#FFAD00',
  },
  business: {
    name: 'Business',
    price: 'Rp 15.000.000/bulan',
    priceNumeric: 15000000,
    duration: 'Minimum 6 bulan',
    minMonths: 6,
    features: [
      'Semua fitur Professional',
      'Optimasi On-Page (Unlimited)',
      'Riset Keyword (100+ keywords)',
      'Link Building (25 backlinks/bulan)',
      'Content Creation (8 artikel/bulan)',
      'Technical SEO Advanced',
      'Local SEO',
      'Dedicated Account Manager',
      'Bi-weekly Strategy Call',
    ],
    color: '#10b981',
  },
  custom: {
    name: 'Custom Enterprise',
    price: 'Custom Quote',
    priceNumeric: 0,
    duration: 'Flexible',
    minMonths: 0,
    features: [
      'Semua fitur Business',
      'Custom strategy',
      'Multiple websites',
      'Priority support',
      'Custom reporting',
    ],
    color: '#8b5cf6',
  },
};

export const industries = [
  { value: 'ecommerce', label: 'E-commerce' },
  { value: 'jasa', label: 'Jasa' },
  { value: 'fnb', label: 'F&B (Food & Beverage)' },
  { value: 'properti', label: 'Properti' },
  { value: 'kesehatan', label: 'Kesehatan' },
  { value: 'pendidikan', label: 'Pendidikan' },
  { value: 'teknologi', label: 'Teknologi' },
  { value: 'lainnya', label: 'Lainnya' },
];

export const goals = [
  { value: 'ranking', label: 'Meningkatkan Ranking di Google' },
  { value: 'traffic', label: 'Meningkatkan Traffic Website' },
  { value: 'leads', label: 'Menghasilkan Leads/Prospek' },
  { value: 'brand', label: 'Meningkatkan Brand Awareness' },
];

export const seoMethodology = [
  {
    phase: 'Audit',
    title: 'Comprehensive SEO Audit',
    description: 'Analisis mendalam website Anda meliputi technical SEO, on-page, off-page, dan competitor analysis.',
    duration: 'Minggu 1-2',
  },
  {
    phase: 'Strategy',
    title: 'Custom Strategy Development',
    description: 'Merancang strategi SEO yang disesuaikan dengan goals bisnis dan kondisi pasar Anda.',
    duration: 'Minggu 2-3',
  },
  {
    phase: 'Implementation',
    title: 'Strategic Implementation',
    description: 'Eksekusi strategi meliputi optimasi on-page, content creation, dan link building.',
    duration: 'Ongoing',
  },
  {
    phase: 'Monitoring',
    title: 'Performance Monitoring',
    description: 'Tracking performa, reporting berkala, dan continuous optimization berdasarkan data.',
    duration: 'Ongoing',
  },
];

export const timeline = [
  {
    phase: 'Foundation',
    period: 'Bulan 1-3',
    title: 'Foundation Phase',
    activities: [
      'Technical SEO audit & fixes',
      'Keyword research & mapping',
      'On-page optimization',
      'Content strategy development',
      'Initial link building',
    ],
    expectedResults: 'Fondasi SEO yang kuat, indexing optimal, dan peningkatan visibility awal.',
  },
  {
    phase: 'Growth',
    period: 'Bulan 4-6',
    title: 'Growth Phase',
    activities: [
      'Content creation & optimization',
      'Aggressive link building',
      'Local SEO optimization',
      'Competitor gap analysis',
      'Performance optimization',
    ],
    expectedResults: 'Peningkatan ranking signifikan, traffic growth 50-100%, leads mulai masuk.',
  },
  {
    phase: 'Scale',
    period: 'Bulan 7+',
    title: 'Scale Phase',
    activities: [
      'Advanced content strategy',
      'Authority building',
      'Conversion optimization',
      'New keyword targeting',
      'Scaling successful tactics',
    ],
    expectedResults: 'Dominasi keyword target, traffic growth 100%+, ROI positif konsisten.',
  },
];

export const termsAndConditions = [
  {
    title: 'Pembayaran',
    items: [
      'Pembayaran dilakukan di muka setiap awal bulan',
      'Pembayaran via transfer bank ke rekening yang tertera',
      'Bukti pembayaran dikirim via WhatsApp atau email',
    ],
  },
  {
    title: 'Durasi Kontrak',
    items: [
      'Kontrak minimum sesuai paket yang dipilih',
      'Perpanjangan otomatis kecuali ada pemberitahuan 14 hari sebelumnya',
      'Early termination dikenakan biaya 50% dari sisa kontrak',
    ],
  },
  {
    title: 'Deliverables',
    items: [
      'Report dikirim sesuai jadwal paket (weekly/monthly)',
      'Akses dashboard reporting 24/7',
      'Meeting/call sesuai paket yang dipilih',
    ],
  },
  {
    title: 'Disclaimer',
    items: [
      'Hasil SEO tidak instan, butuh waktu 3-6 bulan untuk hasil optimal',
      'Ranking dipengaruhi banyak faktor termasuk algoritma Google',
      'Creativism tidak menjamin posisi #1, tapi berkomitmen pada best practices',
    ],
  },
];
