/**
 * KHAIR ALJAAR FOODS — Brand Asset Manifest (Jeddah hub)
 */

export interface ComplianceCertificate {
  id: string
  nameEn: string
  nameAr: string
  body: string
  bodyAr: string
  year: number
  imageSrc: string
  downloadUrl?: string
  verifyUrl?: string
  color: string
  status: 'Active' | 'Pending Renewal' | 'Archived'
  scope: string
  scopeAr: string
}

export const COMPLIANCE_CERTIFICATES: ComplianceCertificate[] = [
  {
    id: 'cr',
    nameEn: 'Egyptian Commercial Registration',
    nameAr: 'السجل التجاري المصري',
    body: 'Available on request for buyers and importers',
    bodyAr: 'متاح عند الطلب للمطابقة والتعاقد (شركة مصرية مقرها القاهرة)',
    year: 2024,
    imageSrc: '/images/brand/sections/hospitality.webp',
    color: '#0A7A38',
    status: 'Active',
    scope: 'Khair Al Jewar Group — Cairo, Egypt',
    scopeAr: 'مجموعة خير الجوار — القاهرة، مصر',
  },
  {
    id: 'export-card',
    nameEn: 'Exporters Registry Card',
    nameAr: 'بطاقة المصدرين',
    body: 'Egyptian export documentation available on request',
    bodyAr: 'مستندات التصدير الرسمية من مصر — متاحة عند الطلب',
    year: 2024,
    imageSrc: '/images/brand/sections/logistics.webp',
    color: '#129A46',
    status: 'Active',
    scope: 'Export documentation — Egypt',
    scopeAr: 'مستندات التصدير الرسمية — مصر',
  },
  {
    id: 'spec-sheet',
    nameEn: 'Product Spec Sheets',
    nameAr: 'بطاقات مواصفات المنتج',
    body: 'Technical specs, packing, and weights per SKU',
    bodyAr: 'المواصفات الفنية والتعبئة والأوزان حسب كل صنف',
    year: 2025,
    imageSrc: '/images/brand/sections/farm.webp',
    color: '#0B5D2B',
    status: 'Active',
    scope: 'Available with official quote request',
    scopeAr: 'تُرسل مع عرض السعر الرسمي عند الطلب',
  },
  {
    id: 'origin',
    nameEn: 'Shipment Health & Origin Docs',
    nameAr: 'الشهادة الصحية وشهادة المنشأ للشحنة',
    body: 'Issued per shipment according to destination requirements',
    bodyAr: 'تصدر لكل شحنة حسب متطلبات بلد الوصول',
    year: 2024,
    imageSrc: '/images/brand/sections/people.webp',
    color: '#E5B84A',
    status: 'Active',
    scope: 'Issued per shipment as required',
    scopeAr: 'تصدر مع الشحنة حسب الطلب',
  },
]

export interface LogisticsPhoto {
  id: string
  titleEn: string
  titleAr: string
  src: string
  location: string
  locationAr: string
  tag: 'Cold Chain' | 'Port Ops' | 'Warehouse' | 'Transport' | 'Farm Gate'
  span?: 1 | 2
}

export const LOGISTICS_TAG_LABELS: Record<LogisticsPhoto['tag'] | 'All', { en: string; ar: string }> = {
  All: { en: 'All', ar: 'الكل' },
  'Port Ops': { en: 'Port Ops', ar: 'الميناء' },
  'Cold Chain': { en: 'Cold Chain', ar: 'سلسلة التبريد' },
  Warehouse: { en: 'Warehouse', ar: 'المستودع' },
  Transport: { en: 'Transport', ar: 'النقل' },
  'Farm Gate': { en: 'Farm Gate', ar: 'المزرعة' },
}

export const LOGISTICS_GALLERY: LogisticsPhoto[] = [
  {
    id: 'lg-01',
    titleEn: 'Loading at the distribution hub',
    titleAr: 'التحميل في مركز التوزيع',
    src: '/images/brand/sections/logistics.webp',
    location: 'Khair Aljaar Hub, Jeddah',
    locationAr: 'مركز خير الجوار، جدة',
    tag: 'Transport',
    span: 2,
  },
  {
    id: 'lg-02',
    titleEn: 'Refrigerated export truck',
    titleAr: 'شاحنة مبردة للتصدير',
    src: '/images/brand/hero-reel/port.png',
    location: 'Jeddah Islamic Port corridor',
    locationAr: 'ممر ميناء جدة الإسلامي',
    tag: 'Port Ops',
    span: 1,
  },
  {
    id: 'lg-03',
    titleEn: 'Regional distribution facility',
    titleAr: 'مرفق التوزيع الإقليمي',
    src: '/images/brand/hero-reel/warehouse.webp',
    location: 'Jeddah, Saudi Arabia',
    locationAr: 'جدة، المملكة العربية السعودية',
    tag: 'Warehouse',
    span: 1,
  },
  {
    id: 'lg-04',
    titleEn: 'Export-grade carton packing',
    titleAr: 'تعبئة كرتونية للتصدير',
    src: '/images/brand/studio/hero-stage.webp',
    location: 'Khair Aljaar packhouse',
    locationAr: 'محطة تعبئة خير الجوار',
    tag: 'Warehouse',
    span: 1,
  },
  {
    id: 'lg-05',
    titleEn: 'Fresh produce ready for the cold chain',
    titleAr: 'محاصيل طازجة جاهزة لسلسلة التبريد',
    src: '/images/brand/hero-reel/produce.png',
    location: 'Khair Aljaar Hub, Jeddah',
    locationAr: 'مركز خير الجوار، جدة',
    tag: 'Cold Chain',
    span: 1,
  },
  {
    id: 'lg-06',
    titleEn: 'At the partner farm gate',
    titleAr: 'عند بوابة المزرعة الشريكة',
    src: '/images/brand/sections/farm.webp',
    location: 'Partner farms · via Jeddah',
    locationAr: 'مزارع شريكة · عبر جدة',
    tag: 'Farm Gate',
    span: 2,
  },
]

export interface TeamPhoto {
  id: string
  captionEn: string
  captionAr: string
  roleEn: string
  roleAr: string
  src: string
  location: string
}

export const TEAM_GALLERY: TeamPhoto[] = [
  {
    id: 'tm-01',
    captionEn: 'Partner farm harvest — ready for export coordination',
    captionAr: 'حصاد المزارع الشريكة — جاهز لتنسيق التصدير',
    roleEn: 'Harvest partners',
    roleAr: 'شركاء الحصاد',
    src: '/images/brand/sections/people.webp',
    location: 'Partner farms · via Jeddah',
  },
  {
    id: 'tm-02',
    captionEn: 'Warehouse operations specialist',
    captionAr: 'متخصص عمليات المستودع',
    roleEn: 'Warehouse operations',
    roleAr: 'عمليات المستودع',
    src: '/images/brand/sections/logistics.webp',
    location: 'Khair Aljaar Hub, Jeddah',
  },
  {
    id: 'tm-03',
    captionEn: 'Modern agricultural partnership facility',
    captionAr: 'مرفق شراكة زراعية حديث',
    roleEn: 'Farm partnership',
    roleAr: 'شراكة المزرعة',
    src: '/images/brand/sections/farm.webp',
    location: 'Partner network · Jeddah coordinated',
  },
]

export interface ProductGalleryItem {
  id: string
  titleEn: string
  titleAr: string
  descEn: string
  descAr: string
  detailEn: string
  detailAr: string
  categoryEn: string
  categoryAr: string
  src: string
  span?: 1 | 2
}

/** Legacy showcase — keep catalog on /images/products via PRODUCT_SLUG_IMAGES */
export const PRODUCT_GALLERY: ProductGalleryItem[] = []
