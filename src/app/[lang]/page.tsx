export const revalidate = 60

import HeroBrand from '@/components/sections/HeroBrand'
import PartnerStrip from '@/components/sections/PartnerStrip'
import NewArrivals from '@/components/sections/NewArrivals'
import ProductsDesire from '@/components/sections/ProductsDesire'
import ExportDocsStrip from '@/components/sections/ExportDocsStrip'
import PartnerLogoMarquee from '@/components/sections/PartnerLogoMarquee'
import HomeFaq from '@/components/sections/HomeFaq'
import HomeCloser from '@/components/sections/HomeCloser'
import { getProducts } from '@/lib/actions/products'
import JsonLd from '@/components/seo/JsonLd'
import { faqJsonLd, buildPageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import { asLocale, tx } from '@/lib/i18n/localize'

export function generateMetadata({ params: { lang } }: { params: { lang: string } }): Metadata {
  const locale = asLocale(lang)
  return buildPageMetadata({
    lang: locale,
    path: '',
    title: tx(locale, {
      en: 'Egyptian Produce & Rice Exporter to Saudi Arabia & GCC | Khair Al Jewar',
      ar: 'تصدير الخضار والفاكهة والأرز من مصر للسعودية والخليج | خير الجوار',
      ur: 'مصر سے سعودی عرب اور خلیج کے لیے تازہ اور منجمد پیداوار برآمد کنندہ | خیر الجوار',
      hi: 'मिस्र से सऊदी अरब व खाड़ी के लिए उपज निर्यातक | ख़ैर अल-जवार',
    }),
    description: tx(locale, {
      en: 'Egyptian exporter headquartered in Cairo supplying fresh citrus, fruits, vegetables, IQF frozen produce, legumes, and Camolino rice to Saudi Arabia and the Gulf. Request a quote.',
      ar: 'شركة مصرية مقرها القاهرة لتصدير الخضار والفاكهة الطازجة والمجمدة IQF والبقول والأرز المصري الكامولينو للسعودية والخليج. اطلب عرض سعر.',
      ur: 'قاہرہ، مصر سے تازہ پھل، سبزیاں، IQF منجمد پیداوار، دالیں اور مصری چاول کی برآمد۔ قیمت کی درخواست کریں۔',
      hi: 'काहिरा, मिस्र से ताज़ा फल, सब्ज़ियाँ, IQF फ्रोज़न उपज, दालें और मिस्री चावल का निर्यात। कोटेशन माँगें।',
    }),
  })
}

/**
 * Premium home — fewer stacked bands, clearer hierarchy:
 * hero → trust → arrivals → catalog → docs → partners → FAQ → closer
 */
export default async function Home({
  params: { lang },
}: {
  params: { lang: string }
}) {
  const products = await getProducts()
  const locale = asLocale(lang)

  return (
    <div className="relative bg-cream selection:bg-secondary/40 selection:text-primary">
      <JsonLd data={faqJsonLd(locale)} />
      <HeroBrand lang={locale} />
      <PartnerStrip lang={locale} />
      <NewArrivals lang={locale} products={products} />
      <ProductsDesire lang={locale} products={products} />
      <ExportDocsStrip lang={locale} />
      <div id="partners" className="scroll-mt-24">
        <PartnerLogoMarquee lang={locale} />
      </div>
      <HomeFaq lang={locale} />
      <HomeCloser lang={locale} />
    </div>
  )
}
