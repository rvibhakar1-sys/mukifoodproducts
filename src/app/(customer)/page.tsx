'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'
import { useCart } from '@/context/CartContext'
import { useToast } from '@/components/ui/Toast'
import { formatPrice } from '@/lib/utils'

interface Product {
  id: string
  nameEn: string
  nameTa: string
  slug: string
  descriptionEn: string
  descriptionTa: string
  images: string
  featured: boolean
  variants: {
    id: string
    nameEn: string
    nameTa: string
    price: number
    stock: number
    weight: number
  }[]
  category: { nameEn: string; nameTa: string }
}

const jaggeryTimeline = [
  { step: 1, titleEn: 'Harvest', titleTa: 'அறுவடை', descEn: 'Fresh sugarcane harvested from local farms', descTa: 'உள்ளூர் பண்ணைகளிலிருந்து புதிய கரும்பு அறுவடை', icon: '🌾' },
  { step: 2, titleEn: 'Extract Juice', titleTa: 'சாறு எடுத்தல்', descEn: 'Juice extracted using traditional wooden crushers', descTa: 'பாரம்பரிய மர நசுக்கிகளைப் பயன்படுத்தி சாறு எடுக்கப்படுகிறது', icon: '🫧' },
  { step: 3, titleEn: 'Boil & Purify', titleTa: 'கொதிக்க & சுத்திகரி', descEn: 'Slow-cooked in iron pans over wood fire', descTa: 'விறகு தீயில் இரும்பு பாத்திரங்களில் மெதுவாக சமைக்கப்படுகிறது', icon: '🔥' },
  { step: 4, titleEn: 'Shape & Cool', titleTa: 'வடிவமை & குளிர்', descEn: 'Hand-molded into blocks and cooled naturally', descTa: 'கையால் வடிவமைக்கப்பட்டு இயற்கையாக குளிர்விக்கப்படுகிறது', icon: '🧊' },
  { step: 5, titleEn: 'Pack & Ship', titleTa: 'பேக் & அனுப்பு', descEn: 'Packed hygienically and shipped to your doorstep', descTa: 'சுகாதாரமாக பேக் செய்யப்பட்டு உங்கள் வீட்டு வாசலுக்கு அனுப்பப்படுகிறது', icon: '📦' },
]

const testimonials = [
  { name: 'Priya S.', location: 'Chennai', text: 'The best Nattu Sakkarai I have ever tasted! Takes me back to my grandmother\'s kitchen. Pure and authentic.', rating: 5 },
  { name: 'Rajesh K.', location: 'Bangalore', text: 'I\'ve been ordering every month. The quality is consistently excellent. Great for my morning coffee!', rating: 5 },
  { name: 'Meena R.', location: 'Coimbatore', text: 'Sent this as a gift to my family in the US. They loved it! The packaging was beautiful and safe.', rating: 5 },
]

const trustBadges = [
  { icon: '🌿', titleEn: '100% Natural', titleTa: '100% இயற்கை' },
  { icon: '🚫', titleEn: 'No Chemicals', titleTa: 'ரசாயனம் இல்லை' },
  { icon: '👨‍👩‍👧‍👦', titleEn: 'Family Made', titleTa: 'குடும்பம் செய்தது' },
  { icon: '🏆', titleEn: 'Premium Quality', titleTa: 'உயர்தர தரம்' },
  { icon: '📦', titleEn: 'Safe Packaging', titleTa: 'பாதுகாப்பான பேக்கிங்' },
  { icon: '🚚', titleEn: 'All India Delivery', titleTa: 'அனைத்து இந்தியா டெலிவரி' },
]

const HERO_IMAGE = '/images/nattu-sakkarai-hero.jpg'
const HERITAGE_IMAGE = '/images/family-heritage.jpg'

function resolveProductImage(imagesJson: string): string {
  try {
    const parsed = JSON.parse(imagesJson || '[]')
    const first = Array.isArray(parsed) ? parsed[0] : ''
    if (!first || first === '/images/jaggery-1.jpg' || first === '/images/jaggery-2.jpg' || first === '/images/placeholder.jpg') {
      return HERO_IMAGE
    }
    return first
  } catch {
    return HERO_IMAGE
  }
}

/**
 * Authentic NKC-mural style Panai Maram (palmyra tree) silhouette with spiky fan clusters
 * and sky gaps inside the crown rather than simple geometric triangles.
 */
function NkcPalmyraTree({ className, flip = false }: { className: string; flip?: boolean }) {
  return (
    <svg
      className={className}
      viewBox="0 0 240 310"
      aria-hidden="true"
    >
      <g transform={flip ? 'translate(240,0) scale(-1,1)' : undefined}>
        {/* Organic curved palmyra trunk with root flare and fibrous collar */}
        <path
          d="M106,305 C109,242 114,176 121,116 L130,116 C125,176 123,242 126,305 Z"
          fill="#df802c"
        />
        <path d="M112,126 L120,112 L126,128 L131,114 L134,126 Z" fill="#df802c" />

        {/* Dense spiky palmyra fan crown with natural sky cutouts */}
        <g fill="#df802c" transform="translate(124,104)">
          <circle cx="0" cy="-2" r="30" />
          {/* Top-left spiky lobe */}
          <path d="M-8,-14 L-40,-62 L-28,-54 L-36,-72 L-20,-56 L-22,-76 L-10,-56 L-6,-78 L4,-56 L14,-74 L14,-52 L28,-66 L20,-44 L0,-10 Z" />
          {/* Top-right spiky lobe */}
          <path d="M10,-12 L30,-58 L36,-44 L50,-60 L44,-40 L62,-50 L50,-32 L70,-38 L54,-18 L74,-18 L52,-4 L14,4 Z" />
          {/* Mid-left outward fan */}
          <path d="M-12,-4 L-58,-28 L-48,-16 L-72,-22 L-52,-6 L-76,-6 L-54,4 L-74,16 L-48,14 L-62,26 L-16,10 Z" />
          {/* Lower-left drooping palm cluster */}
          <path d="M-10,6 L-64,20 L-48,26 L-72,38 L-46,38 L-66,54 L-38,46 L-52,64 L-26,50 L-32,70 L-14,50 L-12,68 L0,42 L4,14 Z" />
          {/* Mid-right fan */}
          <path d="M14,0 L62,-6 L50,4 L74,6 L52,16 L72,24 L46,24 L62,38 L34,30 L12,14 Z" />
          {/* Lower-right drooping palm cluster */}
          <path d="M8,12 L54,30 L40,36 L60,50 L34,48 L48,66 L22,54 L30,72 L12,52 L10,68 L0,40 Z" />
          {/* Sky-gap cutouts inside crown */}
          <polygon points="-26,-24 -14,-19 -21,-12" fill="#16110e" />
          <polygon points="18,-30 30,-23 21,-18" fill="#16110e" />
          <polygon points="12,-6 27,-4 16,3" fill="#16110e" />
          <polygon points="-15,19 -4,25 -13,30" fill="#16110e" />
          <polygon points="16,18 27,22 18,28" fill="#16110e" />
        </g>
      </g>
    </svg>
  )
}

/**
 * Spiky mini-palm / bush horizon strip matching the lower border of the NKC wall mural.
 */
function NkcHorizonSilhouettes() {
  const miniPalms = [48, 125, 205, 285, 365, 455, 545, 650, 745, 840, 930, 1025, 1125]
  return (
    <svg
      className="absolute bottom-0 left-0 w-full h-32 sm:h-44 pointer-events-none"
      preserveAspectRatio="none"
      viewBox="0 0 1200 180"
      aria-hidden="true"
    >
      <path d="M0,126 Q300,104 600,122 T1200,114 L1200,180 L0,180 Z" fill="#df802c" opacity="0.94" />
      {miniPalms.map((x, idx) => {
        const y = idx % 2 === 0 ? 114 : 119
        return (
          <g key={x} fill="#df802c" opacity="0.94" transform={`translate(${x},${y})`}>
            <rect x="-3" y="-6" width="6" height="22" />
            <path d="M0,-8 L-18,-18 L-11,-12 L-22,-10 L-10,-6 L-20,0 L-6,-2 L0,-18 L8,-2 L20,0 L10,-6 L22,-10 L11,-12 L18,-18 Z" />
          </g>
        )
      })}
    </svg>
  )
}

export default function HomePage() {
  const { lang, t } = useLanguage()
  const { addItem } = useCart()
  const { showToast } = useToast()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [chatOpen, setChatOpen] = useState(false)

  useEffect(() => {
    fetch('/api/products?featured=true')
      .then(res => res.json())
      .then(data => {
        setProducts(data.products || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleAddToCart = (product: Product, variant: Product['variants'][0]) => {
    addItem({
      variantId: variant.id,
      productId: product.id,
      nameEn: product.nameEn,
      nameTa: product.nameTa,
      variantNameEn: variant.nameEn,
      variantNameTa: variant.nameTa,
      price: variant.price,
      image: resolveProductImage(product.images),
      maxStock: variant.stock,
    })
    showToast(lang === 'en' ? 'Added to cart!' : 'கூடையில் சேர்க்கப்பட்டது!')
  }

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP || '919876543210'

  return (
    <div>
      {/* NKC-Inspired Heritage Hero Section (Matte Black + Rich Jaggery Orange + Authentic Palmyra Trees + Hero Image) */}
      <section
        className="relative overflow-hidden text-amber-50 min-h-[calc(97vh-68px)] flex items-center"
        style={{
          background: 'linear-gradient(180deg, #120f0d 0%, #191411 74%, #d97a28 100%)',
        }}
      >
        <NkcHorizonSilhouettes />

        {/* Left, Center-Right & Right Authentic NKC Panai Maram Silhouettes */}
        <NkcPalmyraTree className="absolute bottom-6 -left-12 sm:left-0 w-48 sm:w-72 h-64 sm:h-[390px] pointer-events-none opacity-85" />
        <NkcPalmyraTree className="hidden lg:block absolute bottom-8 left-[54%] -translate-x-1/2 w-64 h-[340px] pointer-events-none opacity-45" />
        <NkcPalmyraTree className="absolute bottom-6 -right-10 sm:right-2 w-48 sm:w-72 h-64 sm:h-[390px] pointer-events-none opacity-85" flip />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-20 sm:pt-16 sm:pb-24">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Heritage Copy & Action Bar */}
            <div className="lg:col-span-7 text-center lg:text-left animate-fade-in">
              <p className="text-xs sm:text-sm font-semibold text-[#e88934] tracking-wide">
                — ❖ &ldquo;தமிழரின் பாரம்பரியம் நிறைந்த சுவை&rdquo; ❖ —
              </p>
              <p className="mt-1.5 text-lg sm:text-2xl font-extrabold text-[#f7a44c]">
                {lang === 'en' ? 'உணவே மருந்து • Food is Medicine' : 'உணவே மருந்து'}
              </p>
              <h1 className="mt-2 text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
                MUKIFOOD <span className="text-[#e88934]">NATTU SAKKARAI</span>
              </h1>
              <p className="mt-3 text-sm sm:text-base text-amber-100/90 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {lang === 'en'
                  ? '100% Pure Cane Jaggery Powder — no food additives, no preservatives, slow-cooked in traditional iron pans.'
                  : 'உணவு சேர்க்கைகள் மற்றும் ரசாயனம் இல்லாமல், பாரம்பரிய முறையில் சுத்தமாக தயாரிக்கப்படும் 100% இயற்கை நாட்டு சர்க்கரை.'}
              </p>

              {/* Action Bar (Shop Now + Order on WhatsApp + Chat with us) */}
              <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#e0822d] hover:bg-[#f0933b] text-stone-950 font-extrabold text-sm shadow-lg transition-all"
                >
                  {t('shopNow')} →
                </Link>

                <a
                  href={`https://wa.me/${whatsappNumber}?text=Hi!%20I%20want%20to%20order%20Nattu%20Sakkarai%20from%20MUKIFOOD`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg transition-all"
                >
                  <span>📱</span>
                  <span>{lang === 'en' ? 'Order on WhatsApp' : 'WhatsApp-ல் ஆர்டர் செய்ய'}</span>
                </a>

                <button
                  onClick={() => setChatOpen(!chatOpen)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1b1512]/90 hover:bg-[#2b2019] border border-[#e0822d]/60 text-[#f7a44c] font-bold text-sm shadow-lg transition-all"
                >
                  <span>💬</span>
                  <span>{lang === 'en' ? 'Chat with us' : 'உதவிக்கு பேச'}</span>
                </button>
              </div>

              {/* Inline Quick-Help Box below the buttons when Chat is clicked */}
              {chatOpen && (
                <div className="mt-4 max-w-lg mx-auto lg:mx-0 bg-white text-stone-800 rounded-2xl shadow-2xl border border-amber-200 p-4 text-left animate-fade-in">
                  <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-full bg-[#e0822d] text-stone-950 flex items-center justify-center text-xs font-extrabold">M</span>
                      <span className="font-bold text-sm">MUKIFOOD Helper</span>
                    </div>
                    <button onClick={() => setChatOpen(false)} className="text-stone-400 hover:text-stone-700 text-sm font-bold">✕</button>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 mt-2.5">
                    {lang === 'en'
                      ? 'Need help with 250g, 500g, or 1kg Nattu Sakkarai orders, pincode delivery, or bulk rates?'
                      : '250 கிராம், 500 கிராம், 1 கிலோ நாட்டு சர்க்கரை ஆர்டர் அல்லது மொத்த விலை விவரம் தேவையா?'}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Link href="/track" className="px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-950 text-xs font-bold hover:bg-amber-200">
                      {t('trackOrder')}
                    </Link>
                    <Link href="/wholesale" className="px-3.5 py-1.5 rounded-full bg-stone-100 text-stone-800 text-xs font-bold hover:bg-stone-200">
                      {t('wholesale')}
                    </Link>
                    <a
                      href={`https://wa.me/${whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500"
                    >
                      WhatsApp Support
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Right Showcase Image: Authentic Nattu Sakkarai Bowl & Fresh Sugarcane */}
            <div className="lg:col-span-5 animate-slide-up">
              <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden border-2 border-[#e0822d]/60 bg-[#1b1512] shadow-2xl">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={HERO_IMAGE}
                    alt={lang === 'en' ? 'Pure traditional Tamil Nadu Nattu Sakkarai in a clay bowl with fresh sugarcane' : 'பாரம்பரிய தமிழ்நாடு தூய நாட்டு சர்க்கரை மற்றும் கரும்பு'}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14110f]/80 via-transparent to-transparent" />
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-2 bg-[#1b1512] border-t border-[#e0822d]/30">
                  <span className="text-xs font-bold text-[#f7a44c]">
                    🌿 {lang === 'en' ? '100% Unrefined Cane Jaggery' : '100% சுத்தமான நாட்டு சர்க்கரை'}
                  </span>
                  <Link href="/products" className="text-xs font-extrabold text-white hover:text-[#f7a44c] transition-colors">
                    {lang === 'en' ? 'View Packs →' : 'பார்க்க →'}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NKC-Style Purity Promise Strip */}
      <section className="bg-[#14110f] text-amber-50 border-t border-[#e0822d]/35 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs sm:text-sm font-bold text-[#e88934] uppercase tracking-wider">
              {lang === 'en'
                ? 'உணவே மருந்து • 100% Chemical-Free Nattu Sakkarai'
                : 'உணவே மருந்து • ரசாயனம் இல்லாத தூய நாட்டு சர்க்கரை'}
            </p>
            <p className="text-xs sm:text-sm text-amber-100/80 mt-0.5">
              {lang === 'en'
                ? 'No sulphur, no soda, no artificial colour — direct from Tamil Nadu cane farms to your kitchen.'
                : 'சல்பர், சோடா, செயற்கை நிறம் எதுவும் சேர்க்காமல் நேரடியாக விவசாயிகளிடமிருந்து உங்கள் சமையலறைக்கு.'}
            </p>
          </div>
          <Link href="/products" className="px-4 py-2 rounded-full border border-[#e0822d]/60 text-[#f7a44c] text-xs font-bold hover:bg-[#e0822d] hover:text-stone-950 transition-all shrink-0">
            {t('viewAll')} →
          </Link>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white border-y border-cream-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {trustBadges.map((badge, i) => (
              <div key={i} className="flex items-center justify-center gap-2 py-2">
                <span className="text-2xl">{badge.icon}</span>
                <span className="text-sm font-medium text-earth-700">
                  {lang === 'en' ? badge.titleEn : badge.titleTa}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Products */}
      <section className="min-h-[90vh] flex items-center py-16 sm:py-24">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-earth-900">{t('whyOurProducts')}</h2>
            <div className="mt-4 w-24 h-1 bg-gradient-to-r from-jaggery-400 to-jaggery-600 mx-auto rounded-full" />
            <p className="mt-4 text-sm sm:text-base text-earth-500 max-w-2xl mx-auto">
              {lang === 'en'
                ? 'Crafted in small farm batches with zero chemicals, preserving authentic Tamil Nadu tradition in every spoon.'
                : 'ரசாயனங்கள் எதுவும் இன்றி, பாரம்பரிய முறையில் சிறிய அளவில் தயாரிக்கப்படும் தூய நாட்டு சர்க்கரை.'}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { icon: '🌿', key: 'natural' },
              { icon: '🤲', key: 'handcrafted' },
              { icon: '🌾', key: 'farmFresh' },
              { icon: '🚫', key: 'chemicalFree' },
            ].map((item, i) => (
              <div key={i} className="product-card p-8 sm:p-10 text-center" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="text-6xl mb-5">{item.icon}</div>
                <h3 className="text-xl font-bold text-earth-900 mb-3">{t(item.key)}</h3>
                <p className="text-sm sm:text-base text-earth-500 leading-relaxed">{t(`${item.key}Desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


{/* Add this coding for adding new products



      {/* Featured Products }
      <section className="py-16 sm:py-24 bg-gradient-to-b from-cream-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-earth-900">{t('featuredProducts')}</h2>
              <div className="mt-3 w-20 h-1 bg-gradient-to-r from-jaggery-400 to-jaggery-600 rounded-full" />
            </div>
            <Link href="/products" className="btn-secondary text-sm hidden sm:flex">
              {t('viewAll')} →
            </Link>
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="product-card">
                  <div className="h-48 animate-shimmer" />
                  <div className="p-6 space-y-3">
                    <div className="h-6 w-3/4 animate-shimmer rounded" />
                    <div className="h-4 w-1/2 animate-shimmer rounded" />
                    <div className="h-8 w-1/3 animate-shimmer rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(product => {
                const minPrice = Math.min(...product.variants.map(v => v.price))
                const hasStock = product.variants.some(v => v.stock > 0)
                const imgSrc = resolveProductImage(product.images)
                return (
                  <div key={product.id} className="product-card group overflow-hidden">
                    <Link href={`/products/${product.slug}`} className="block relative h-52 bg-jaggery-950 overflow-hidden">
                      <Image
                        src={imgSrc}
                        alt={lang === 'en' ? product.nameEn : product.nameTa}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
                    <div className="p-6">
                      <span className="text-xs font-medium text-jaggery-600 bg-jaggery-50 px-2 py-1 rounded-full">
                        {lang === 'en' ? product.category.nameEn : product.category.nameTa}
                      </span>
                      <Link href={`/products/${product.slug}`}>
                        <h3 className="mt-3 text-xl font-bold text-earth-900 hover:text-jaggery-600 transition-colors">
                          {lang === 'en' ? product.nameEn : product.nameTa}
                        </h3>
                      </Link>
                      <p className="mt-2 text-sm text-earth-500 line-clamp-2">
                        {lang === 'en' ? product.descriptionEn : product.descriptionTa}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {product.variants.map(v => (
                          <span key={v.id} className="text-xs px-2 py-1 bg-cream-100 text-earth-600 rounded-full">
                            {lang === 'en' ? v.nameEn : v.nameTa}
                          </span>
                        ))}
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <p className="text-2xl font-bold text-jaggery-600">
                          {formatPrice(minPrice)}
                          <span className="text-xs text-earth-400 font-normal ml-1">
                            {lang === 'en' ? 'onwards' : 'முதல்'}
                          </span>
                        </p>
                        {hasStock ? (
                          <button
                            onClick={() => handleAddToCart(product, product.variants[0])}
                            className="btn-primary text-sm px-4 py-2"
                          >
                            {t('addToCart')}
                          </button>
                        ) : (
                          <span className="text-sm text-red-500 font-medium">{t('outOfStock')}</span>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          <div className="mt-8 text-center sm:hidden">
            <Link href="/products" className="btn-secondary">{t('viewAll')} →</Link>
          </div>
        </div>
      </section>
*/}
      {/* How It's Made - Jaggery Timeline */}
      <section className="min-h-[90vh] flex items-center py-16 sm:py-24 bg-[#14110f] text-white">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#f7a44c]">{t('howItsMade')}</h2>
            <p className="mt-3 text-amber-100/75 max-w-2xl mx-auto">
              {lang === 'en'
                ? 'Our Nattu Sakarai is crafted using a centuries-old process — no machines, no chemicals, just pure traditional expertise.'
                : 'எங்கள் நாட்டு சர்க்கரை நூற்றாண்டுகள் பழமையான செயல்முறையைப் பயன்படுத்தி தயாரிக்கப்படுகிறது — இயந்திரங்கள் இல்லை, ரசாயனங்கள் இல்லை.'}
            </p>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-[#e0822d]/40 -translate-y-1/2" />
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-8">
              {jaggeryTimeline.map((step, i) => (
                <div key={i} className="relative text-center group">
                  <div className="relative z-10 w-20 h-20 mx-auto bg-gradient-to-br from-[#e0822d] to-[#b55a14] rounded-2xl flex items-center justify-center text-4xl shadow-lg group-hover:scale-110 transition-transform mb-4">
                    {step.icon}
                  </div>
                  <div className="absolute top-10 left-1/2 -translate-x-1/2 w-8 h-8 bg-[#14110f] rounded-full border-4 border-[#e0822d] hidden lg:block" />
                  <h3 className="text-lg font-bold text-[#f7a44c]">
                    {lang === 'en' ? step.titleEn : step.titleTa}
                  </h3>
                  <p className="mt-2 text-sm text-amber-100/75">
                    {lang === 'en' ? step.descEn : step.descTa}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="min-h-[90vh] flex items-center py-16 sm:py-24">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-earth-900 mb-6">{t('brandStory')}</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-jaggery-400 to-jaggery-600 rounded-full mb-6" />
              <p className="text-lg text-earth-600 leading-relaxed">{t('brandStoryText')}</p>
              <div className="mt-8 grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-jaggery-50 rounded-xl">
                  <p className="text-3xl font-bold text-jaggery-600">3+</p>
                  <p className="text-sm text-earth-500 mt-1">{lang === 'en' ? 'Generations' : 'தலைமுறைகள்'}</p>
                </div>
                <div className="text-center p-4 bg-cane-50 rounded-xl">
                  <p className="text-3xl font-bold text-cane-600">100%</p>
                  <p className="text-sm text-earth-500 mt-1">{lang === 'en' ? 'Natural' : 'இயற்கை'}</p>
                </div>
                <div className="text-center p-4 bg-cream-100 rounded-xl">
                  <p className="text-3xl font-bold text-cream-700">500+</p>
                  <p className="text-sm text-earth-500 mt-1">{lang === 'en' ? 'Happy Families' : 'மகிழ்ச்சியான குடும்பங்கள்'}</p>
                </div>
              </div>
            </div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-[#e0822d]/40 bg-[#1b1512]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={HERITAGE_IMAGE}
                  alt={lang === 'en' ? 'Traditional South Indian wood-fire sugarcane boiling in an iron kopparai' : 'பாரம்பரிய விறகு அடுப்பு இரும்பு கொப்பரையில் கரும்பு சாறு காய்ச்சும் முறை'}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14110f]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-amber-50">
                  <p className="text-sm sm:text-base font-bold text-[#f7a44c]">
                    {lang === 'en' ? '🔥 A Family Tradition — Wood-Fire Kopparai' : '🔥 ஒரு குடும்ப பாரம்பரியம் — விறகு அடுப்பு தயாரிப்பு'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="min-h-[90vh] flex items-center py-16 sm:py-24 bg-gradient-to-b from-cream-50 to-white">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-earth-900">{t('testimonials')}</h2>
            <div className="mt-3 w-20 h-1 bg-gradient-to-r from-jaggery-400 to-jaggery-600 mx-auto rounded-full" />
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {testimonials.map((review, i) => (
              <div key={i} className="product-card p-6">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <span key={j} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
                <p className="text-earth-600 italic leading-relaxed">&ldquo;{review.text}&rdquo;</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-jaggery-300 to-jaggery-500 rounded-full flex items-center justify-center text-white font-bold">
                    {review.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-earth-900">{review.name}</p>
                    <p className="text-xs text-earth-500">{review.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Delivery CTA */}
      <section className="py-12 bg-gradient-to-r from-cane-600 to-cane-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold mb-3">
            🚚 {lang === 'en' ? 'FREE Delivery on orders above ₹500!' : '₹500 க்கு மேல் இலவச டெலிவரி!'}
          </h3>
          <p className="text-cane-100 mb-6">
            {lang === 'en' ? 'Order now and get it delivered fresh to your doorstep' : 'இப்போது ஆர்டர் செய்து உங்கள் வீட்டு வாசலில் புதியதாக பெறுங்கள்'}
          </p>
          <Link href="/products" className="inline-flex items-center gap-2 bg-white text-cane-700 px-8 py-3 rounded-xl font-bold hover:bg-cream-50 transition-all shadow-lg">
            {t('shopNow')} →
          </Link>
        </div>
      </section>
    </div>
  )
}
