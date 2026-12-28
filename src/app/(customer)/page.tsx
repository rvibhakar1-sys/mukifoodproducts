'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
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

const defaultHeroPacks = [
  {
    badgeEn: 'Trial Pack',
    badgeTa: 'சிறிய பேக்',
    icon: '🍯',
    packLabel: 'NET 500g POUCH',
    titleEn: 'Nattu Sakkarai — 500g',
    titleTa: 'நாட்டு சர்க்கரை — 500 கிராம்',
    descEn: 'Zip-lock stand-up pouch • 100% Pure',
    descTa: 'சுத்தமான ஜிப்-லாக் பவுச்',
    price: 85,
    popular: false,
  },
  {
    badgeEn: '★ Most Popular',
    badgeTa: '★ அதிகம் விற்பனை',
    icon: '🌾',
    packLabel: 'FAMILY 1 KG POUCH',
    titleEn: 'Nattu Sakkarai — 1 kg',
    titleTa: 'நாட்டு சர்க்கரை — 1 கிலோ',
    descEn: 'Daily coffee, tea & traditional sweets',
    descTa: 'தினசரி காபி, டீ & இனிப்புகளுக்கு',
    price: 160,
    popular: true,
  },
  {
    badgeEn: 'Free Delivery',
    badgeTa: 'இலவச டெலிவரி',
    icon: '📦',
    packLabel: 'VALUE 5 KG PACK',
    titleEn: 'Nattu Sakkarai — 5 kg',
    titleTa: 'நாட்டு சர்க்கரை — 5 கிலோ',
    descEn: 'Best value for families & functions',
    descTa: 'குடும்பம் & விசேஷங்களுக்கு',
    price: 750,
    popular: false,
  },
]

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
      image: JSON.parse(product.images || '[]')[0] || '/images/placeholder.jpg',
      maxStock: variant.stock,
    })
    showToast(lang === 'en' ? 'Added to cart!' : 'கூடையில் சேர்க்கப்பட்டது!')
  }

  const primaryProduct = products[0]
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP || '919876543210'

  return (
    <div>
      {/* NKC-Inspired Heritage Hero Section (Matte Black + Rich Jaggery Orange + Palmyra Trees) */}
      <section
        className="relative overflow-hidden text-amber-50"
        style={{
          background: 'linear-gradient(180deg, #120f0d 0%, #191411 72%, #d97a28 100%)',
        }}
      >
        {/* Bottom Orange Horizon + Tree-line Silhouettes */}
        <svg
          className="absolute bottom-0 left-0 w-full h-32 sm:h-44 pointer-events-none"
          preserveAspectRatio="none"
          viewBox="0 0 1200 180"
        >
          <path d="M0,125 Q300,105 600,122 T1200,115 L1200,180 L0,180 Z" fill="#df802c" opacity="0.92" />
          <g fill="#df802c" opacity="0.92">
            <circle cx="55" cy="116" r="18" /><circle cx="75" cy="120" r="14" />
            <circle cx="135" cy="112" r="20" /><circle cx="158" cy="118" r="13" />
            <circle cx="220" cy="114" r="16" /><circle cx="242" cy="116" r="18" />
            <circle cx="310" cy="110" r="19" /><circle cx="332" cy="116" r="14" />
            <circle cx="400" cy="114" r="17" /><circle cx="425" cy="118" r="15" />
            <circle cx="495" cy="112" r="20" /><circle cx="520" cy="118" r="14" />
            <circle cx="670" cy="114" r="18" /><circle cx="695" cy="118" r="15" />
            <circle cx="765" cy="110" r="20" /><circle cx="790" cy="116" r="14" />
            <circle cx="860" cy="113" r="17" /><circle cx="885" cy="117" r="15" />
            <circle cx="955" cy="110" r="19" /><circle cx="980" cy="116" r="14" />
            <circle cx="1050" cy="112" r="18" /><circle cx="1075" cy="117" r="14" />
            <circle cx="1145" cy="111" r="19" />
          </g>
        </svg>

        {/* Left Panai Maram (Palmyra Tree Silhouette) */}
        <svg className="absolute bottom-6 -left-10 sm:left-2 w-44 sm:w-60 h-60 sm:h-76 pointer-events-none opacity-90" viewBox="0 0 200 260">
          <path d="M94,250 Q98,165 102,95 L110,95 Q106,165 108,250 Z" fill="#df802c" />
          <g fill="#df802c" transform="translate(105,88)">
            <path d="M0,0 L-58,-18 L-48,-5 L-64,6 L-36,8 L-52,24 L-18,14 L-26,34 L-4,16 L0,0 Z" />
            <path d="M0,0 L-42,-44 L-24,-34 L-28,-56 L-10,-36 L0,-60 L12,-36 L28,-54 L24,-32 L46,-42 L0,0 Z" />
            <path d="M0,0 L56,-20 L46,-6 L64,5 L36,9 L54,24 L20,15 L28,34 L5,16 L0,0 Z" />
          </g>
        </svg>

        {/* Right Panai Maram (Palmyra Tree Silhouette) */}
        <svg className="absolute bottom-8 -right-8 sm:right-8 w-44 sm:w-60 h-64 sm:h-80 pointer-events-none opacity-85" viewBox="0 0 200 260">
          <path d="M95,250 Q90,165 96,92 L105,92 Q100,165 108,250 Z" fill="#df802c" />
          <g fill="#df802c" transform="translate(100,85)">
            <path d="M0,0 L-60,-16 L-48,-4 L-65,8 L-36,10 L-52,26 L-18,15 L-26,35 L-4,16 L0,0 Z" />
            <path d="M0,0 L-44,-46 L-24,-34 L-28,-58 L-10,-38 L0,-62 L12,-38 L30,-56 L24,-32 L48,-44 L0,0 Z" />
            <path d="M0,0 L58,-18 L46,-5 L64,7 L36,10 L54,26 L20,16 L28,35 L5,16 L0,0 Z" />
          </g>
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 sm:pt-14 sm:pb-16">
          {/* Heritage Title Block */}
          <div className="text-center mb-8 sm:mb-10 animate-fade-in">
            <p className="text-xs sm:text-sm font-semibold text-[#e88934] tracking-wide">
              — ❖ &ldquo;தமிழரின் பாரம்பரியம் நிறைந்த சுவை&rdquo; ❖ —
            </p>
            <p className="mt-1.5 text-lg sm:text-2xl font-extrabold text-[#f7a44c]">
              {lang === 'en' ? 'உணவே மருந்து • Food is Medicine' : 'உணவே மருந்து'}
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              MUKIFOOD <span className="text-[#e88934]">NATTU SAKKARAI</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-amber-100/90 max-w-2xl mx-auto leading-relaxed">
              {lang === 'en'
                ? '100% Pure Cane Jaggery Powder — no food additives, no preservatives, slow-cooked in traditional iron pans.'
                : 'உணவு சேர்க்கைகள் மற்றும் ரசாயனம் இல்லாமல், பாரம்பரிய முறையில் சுத்தமாக தயாரிக்கப்படும் 100% இயற்கை நாட்டு சர்க்கரை.'}
            </p>
          </div>

          {/* Nattu Sakkarai Pack Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 max-w-5xl mx-auto">
            {primaryProduct && primaryProduct.variants.length > 0
              ? primaryProduct.variants.slice(0, 3).map((variant, idx) => (
                  <div
                    key={variant.id}
                    className={`bg-[#1b1512]/90 rounded-2xl p-4 sm:p-5 backdrop-blur-sm flex flex-col justify-between shadow-xl transition-transform hover:-translate-y-1 ${
                      idx === 1 ? 'border-2 border-[#f2994a]' : 'border border-[#e0822d]/45'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                            idx === 1
                              ? 'bg-[#e0822d] text-stone-950'
                              : 'bg-[#e0822d]/20 text-[#f7a44c]'
                          }`}
                        >
                          {idx === 1
                            ? lang === 'en' ? '★ Most Popular' : '★ அதிகம் விற்பனை'
                            : variant.price >= 500
                            ? lang === 'en' ? 'Free Delivery' : 'இலவச டெலிவரி'
                            : lang === 'en' ? '100% Pure' : '100% சுத்தம்'}
                        </span>
                        <span className="text-xs text-amber-200/75 font-medium">
                          {variant.stock > 0 ? (lang === 'en' ? 'In Stock' : 'கையிருப்பில்') : t('outOfStock')}
                        </span>
                      </div>
                      <Link href={`/products/${primaryProduct.slug}`}>
                        <div className="h-28 rounded-xl bg-gradient-to-br from-[#2e1f16] to-[#140f0c] flex flex-col items-center justify-center border border-[#e0822d]/30 mb-3">
                          <span className="text-4xl">{idx === 0 ? '🍯' : idx === 1 ? '🌾' : '📦'}</span>
                          <span className="text-xs font-bold tracking-wider text-[#f7a44c] mt-1.5 uppercase">
                            {lang === 'en' ? variant.nameEn : variant.nameTa}
                          </span>
                        </div>
                        <h3 className="font-bold text-base text-white hover:text-[#f7a44c] transition-colors">
                          {lang === 'en' ? primaryProduct.nameEn : primaryProduct.nameTa} — {lang === 'en' ? variant.nameEn : variant.nameTa}
                        </h3>
                      </Link>
                      <p className="text-xs text-amber-100/75 mt-1 line-clamp-2">
                        {lang === 'en' ? primaryProduct.descriptionEn : primaryProduct.descriptionTa}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#e0822d]/25">
                      <span className="font-extrabold text-[#f7a44c] text-lg">{formatPrice(variant.price)}</span>
                      {variant.stock > 0 ? (
                        <button
                          onClick={() => handleAddToCart(primaryProduct, variant)}
                          className="px-4 py-1.5 rounded-full bg-[#e0822d] hover:bg-[#f0933b] text-stone-950 font-extrabold text-xs transition-all shadow-md"
                        >
                          + {t('addToCart')}
                        </button>
                      ) : (
                        <span className="text-xs text-red-400 font-semibold">{t('outOfStock')}</span>
                      )}
                    </div>
                  </div>
                ))
              : defaultHeroPacks.map((pack, idx) => (
                  <div
                    key={idx}
                    className={`bg-[#1b1512]/90 rounded-2xl p-4 sm:p-5 backdrop-blur-sm flex flex-col justify-between shadow-xl ${
                      pack.popular ? 'border-2 border-[#f2994a]' : 'border border-[#e0822d]/45'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                            pack.popular
                              ? 'bg-[#e0822d] text-stone-950'
                              : 'bg-[#e0822d]/20 text-[#f7a44c]'
                          }`}
                        >
                          {lang === 'en' ? pack.badgeEn : pack.badgeTa}
                        </span>
                      </div>
                      <div className="h-28 rounded-xl bg-gradient-to-br from-[#2e1f16] to-[#140f0c] flex flex-col items-center justify-center border border-[#e0822d]/30 mb-3">
                        <span className="text-4xl">{pack.icon}</span>
                        <span className="text-xs font-bold tracking-wider text-[#f7a44c] mt-1.5">{pack.packLabel}</span>
                      </div>
                      <h3 className="font-bold text-base text-white">
                        {lang === 'en' ? pack.titleEn : pack.titleTa}
                      </h3>
                      <p className="text-xs text-amber-100/75 mt-1">
                        {lang === 'en' ? pack.descEn : pack.descTa}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#e0822d]/25">
                      <span className="font-extrabold text-[#f7a44c] text-lg">₹{pack.price}</span>
                      <Link
                        href="/products"
                        className="px-4 py-1.5 rounded-full bg-[#e0822d] hover:bg-[#f0933b] text-stone-950 font-extrabold text-xs transition-all shadow-md"
                      >
                        {t('shopNow')} →
                      </Link>
                    </div>
                  </div>
                ))}
          </div>

          {/* Action Bar BELOW the Cards (Chat with us + Order on WhatsApp + Shop All) */}
          <div className="mt-7 max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-3">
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
            <div className="mt-4 max-w-lg mx-auto bg-white text-stone-800 rounded-2xl shadow-2xl border border-amber-200 p-4 animate-fade-in">
              <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-[#e0822d] text-stone-950 flex items-center justify-center text-xs font-extrabold">M</span>
                  <span className="font-bold text-sm">MUKIFOOD Helper</span>
                </div>
                <button onClick={() => setChatOpen(false)} className="text-stone-400 hover:text-stone-700 text-sm font-bold">✕</button>
              </div>
              <p className="text-xs sm:text-sm text-stone-600 mt-2.5">
                {lang === 'en'
                  ? 'Need help with 500g, 1kg, or 5kg Nattu Sakkarai orders, pincode delivery, or bulk rates?'
                  : '500 கிராம், 1 கிலோ, 5 கிலோ நாட்டு சர்க்கரை ஆர்டர் அல்லது மொத்த விலை விவரம் தேவையா?'}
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
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-earth-900">{t('whyOurProducts')}</h2>
            <div className="mt-3 w-20 h-1 bg-gradient-to-r from-jaggery-400 to-jaggery-600 mx-auto rounded-full" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🌿', key: 'natural' },
              { icon: '🤲', key: 'handcrafted' },
              { icon: '🌾', key: 'farmFresh' },
              { icon: '🚫', key: 'chemicalFree' },
            ].map((item, i) => (
              <div key={i} className="product-card p-6 text-center" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-earth-900 mb-2">{t(item.key)}</h3>
                <p className="text-sm text-earth-500 leading-relaxed">{t(`${item.key}Desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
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
                return (
                  <div key={product.id} className="product-card">
                    <Link href={`/products/${product.slug}`}>
                      <div className="h-48 bg-gradient-to-br from-jaggery-100 to-cream-100 flex items-center justify-center text-6xl">
                        🫕
                      </div>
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

      {/* How It's Made - Jaggery Timeline */}
      <section className="py-16 sm:py-24 bg-[#14110f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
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
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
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
            <div className="bg-gradient-to-br from-jaggery-100 to-cream-100 rounded-3xl p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="text-9xl mb-4">👨‍👩‍👧‍👦</div>
                <p className="text-lg font-medium text-earth-700">{lang === 'en' ? 'A Family Tradition' : 'ஒரு குடும்ப பாரம்பரியம்'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-cream-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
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
