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
  avgRating: number
  reviewCount: number
  variants: { id: string; nameEn: string; nameTa: string; price: number; stock: number; weight: number }[]
  category: { nameEn: string; nameTa: string; slug: string }
}

interface Category {
  id: string
  nameEn: string
  nameTa: string
  slug: string
}

export default function ProductsPage() {
  const { lang, t } = useLanguage()
  const { addItem } = useCart()
  const { showToast } = useToast()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    fetch('/api/admin/categories')
      .then(r => r.json())
      .then(d => setCategories(d.categories || []))
      .catch(() => {})
  }, [])

  useEffect(() => {
    const params = new URLSearchParams()
    if (search) params.set('search', search)
    if (category) params.set('category', category)
    fetch(`/api/products?${params}`)
      .then(r => r.json())
      .then(d => {
        setProducts(d.products || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [search, category])

  const handleAddVariant = (p: Product, v: Product['variants'][0]) => {
    if (!v || v.stock <= 0) return
    addItem({
      variantId: v.id,
      productId: p.id,
      nameEn: p.nameEn,
      nameTa: p.nameTa,
      variantNameEn: v.nameEn,
      variantNameTa: v.nameTa,
      price: v.price,
      image: JSON.parse(p.images || '[]')[0] || '/images/placeholder.jpg',
      maxStock: v.stock,
    })
    showToast(lang === 'en' ? 'Added to cart!' : 'கூடையில் சேர்க்கப்பட்டது!')
  }

  // Flatten product variants into shop cards when there is a single product (e.g., Nattu Sakkarai 250g / 500g / 1kg)
  const variantCards = products.flatMap(p =>
    p.variants.map((v, idx) => ({ product: p, variant: v, idx }))
  )

  return (
    <section
      className="relative min-h-[calc(100vh-80px)] overflow-hidden text-amber-50"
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

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-20">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-xs sm:text-sm font-semibold text-[#e88934] tracking-wide">
            — ❖ &ldquo;தமிழரின் பாரம்பரியம் நிறைந்த சுவை&rdquo; ❖ —
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {lang === 'en' ? 'Shop' : 'கடை'} — <span className="text-[#e88934]">NATTU SAKKARAI</span>
          </h1>
          <p className="mt-2 text-sm text-amber-100/85 max-w-xl mx-auto">
            {lang === 'en'
              ? '100% Pure Cane Jaggery Powder — no food additives, no preservatives, slow-cooked in traditional iron pans.'
              : 'உணவு சேர்க்கைகள் மற்றும் ரசாயனம் இல்லாமல், பாரம்பரிய முறையில் சுத்தமாக தயாரிக்கப்படும் 100% இயற்கை நாட்டு சர்க்கரை.'}
          </p>
        </div>

        {/* Search & Category Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <input
            type="text"
            placeholder={t('search')}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full sm:max-w-xs px-4 py-2.5 rounded-full bg-[#1b1512]/90 border border-[#e0822d]/45 text-amber-50 placeholder-amber-200/50 text-sm focus:outline-none focus:border-[#f2994a]"
          />
          <div className="flex gap-2 flex-wrap justify-center">
            <button
              onClick={() => setCategory('')}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                !category
                  ? 'bg-[#e0822d] text-stone-950'
                  : 'bg-[#1b1512]/80 border border-[#e0822d]/40 text-amber-100 hover:border-[#f2994a]'
              }`}
            >
              {lang === 'en' ? 'All' : 'அனைத்தும்'}
            </button>
            {categories.map(c => (
              <button
                key={c.id}
                onClick={() => setCategory(c.slug)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  category === c.slug
                    ? 'bg-[#e0822d] text-stone-950'
                    : 'bg-[#1b1512]/80 border border-[#e0822d]/40 text-amber-100 hover:border-[#f2994a]'
                }`}
              >
                {lang === 'en' ? c.nameEn : c.nameTa}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-[#1b1512]/90 border border-[#e0822d]/30 rounded-2xl p-5 h-72 animate-pulse" />
            ))}
          </div>
        ) : variantCards.length === 0 ? (
          <div className="text-center py-16 bg-[#1b1512]/70 rounded-2xl border border-[#e0822d]/30 max-w-xl mx-auto">
            <div className="text-5xl mb-3">🔍</div>
            <p className="text-base text-amber-100/80">{t('noResults')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 max-w-5xl mx-auto pt-16 sm:pt-24">
            {variantCards.map(({ product, variant, idx }) => {
              const isPopular = idx === 1
              return (
                <div key={variant.id} className="relative flex flex-col">
                  {/* Single Curved & Leaning Full Panai Maram rising behind the center (500g) card: ~25% tucked behind card, ~75% leaves above */}
                  {isPopular && (
                    <svg
                      className="hidden sm:block absolute -top-32 left-1/2 -translate-x-1/2 w-80 h-80 pointer-events-none z-0"
                      viewBox="0 0 320 340"
                    >
                      {/* Curved leaning trunk */}
                      <path
                        d="M126,335 C130,265 144,200 166,138 C175,114 184,96 192,86 L201,90 C193,102 184,120 176,144 C155,206 142,268 140,335 Z"
                        fill="#df802c"
                      />
                      {/* Authentic NKC Panai Maram crown: rounded fan clusters with fine spiky palm-frond edges */}
                      <g fill="#df802c" transform="translate(194,88)">
                        {/* Central dense crown */}
                        <circle cx="0" cy="0" r="32" />
                        {/* Top-left fan cluster */}
                        <path d="M-8,-12 L-38,-56 L-28,-50 L-34,-66 L-20,-52 L-22,-70 L-10,-52 L-8,-72 L2,-52 L12,-68 L12,-48 L24,-62 L18,-42 L0,-10 Z" />
                        {/* Top-right fan cluster */}
                        <path d="M8,-10 L26,-54 L32,-42 L44,-56 L40,-38 L56,-48 L46,-30 L64,-36 L50,-18 L68,-18 L48,-4 L12,4 Z" />
                        {/* Mid-left horizontal cluster */}
                        <path d="M-12,-4 L-54,-26 L-44,-14 L-66,-20 L-48,-6 L-70,-6 L-50,4 L-68,14 L-44,12 L-56,24 L-14,10 Z" />
                        {/* Bottom-left wide drooping cluster */}
                        <path d="M-10,6 L-58,18 L-44,24 L-66,34 L-42,34 L-60,48 L-34,42 L-48,58 L-24,46 L-30,64 L-12,46 L-12,64 L0,40 L4,14 Z" />
                        {/* Mid-right cluster */}
                        <path d="M14,0 L56,-6 L46,4 L68,6 L48,14 L66,22 L42,22 L56,34 L32,28 L12,14 Z" />
                        {/* Bottom-right drooping cluster */}
                        <path d="M8,12 L48,28 L36,34 L54,46 L30,44 L44,60 L20,50 L28,66 L10,48 L8,64 L0,38 Z" />
                        {/* Small dark sky-gaps inside the crown (like the NKC mural) */}
                        <polygon points="-24,-22 -14,-18 -20,-12" fill="#14100d" />
                        <polygon points="18,-28 28,-22 20,-18" fill="#14100d" />
                        <polygon points="10,-6 24,-4 14,2" fill="#14100d" />
                        <polygon points="-14,18 -4,24 -12,28" fill="#14100d" />
                        <polygon points="14,16 24,20 16,26" fill="#14100d" />
                      </g>
                    </svg>
                  )}
                  <div
                    className={`relative z-10 flex-1 bg-[#1b1512] rounded-2xl p-4 sm:p-5 flex flex-col justify-between shadow-xl transition-transform hover:-translate-y-1 ${
                      isPopular ? 'border-2 border-[#f2994a]' : 'border border-[#e0822d]/45'
                    }`}
                  >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          isPopular
                            ? 'bg-[#e0822d] text-stone-950'
                            : 'bg-[#e0822d]/20 text-[#f7a44c]'
                        }`}
                      >
                        {isPopular
                          ? lang === 'en' ? '★ Most Popular' : '★ அதிகம் விற்பனை'
                          : variant.price >= 500
                          ? lang === 'en' ? 'Free Delivery' : 'இலவச டெலிவரி'
                          : lang === 'en' ? '100% Pure' : '100% சுத்தம்'}
                      </span>
                      <span className="text-xs text-amber-200/75 font-medium">
                        {variant.stock > 0 ? (lang === 'en' ? 'In Stock' : 'கையிருப்பில்') : t('outOfStock')}
                      </span>
                    </div>

                    <Link href={`/products/${product.slug}`}>
                      <div className="h-28 rounded-xl bg-gradient-to-br from-[#2e1f16] to-[#140f0c] flex flex-col items-center justify-center border border-[#e0822d]/30 mb-3">
                        <span className="text-4xl">{idx % 3 === 0 ? '🍯' : idx % 3 === 1 ? '🌾' : '📦'}</span>
                        <span className="text-xs font-bold tracking-wider text-[#f7a44c] mt-1.5 uppercase">
                          {lang === 'en' ? variant.nameEn : variant.nameTa}
                        </span>
                      </div>
                      <h3 className="font-bold text-base text-white hover:text-[#f7a44c] transition-colors">
                        {lang === 'en' ? product.nameEn : product.nameTa} — {lang === 'en' ? variant.nameEn : variant.nameTa}
                      </h3>
                    </Link>

                    <p className="text-xs text-amber-100/75 mt-1 line-clamp-2">
                      {lang === 'en' ? product.descriptionEn : product.descriptionTa}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#e0822d]/25">
                    <span className="font-extrabold text-[#f7a44c] text-lg">{formatPrice(variant.price)}</span>
                    {variant.stock > 0 ? (
                      <button
                        onClick={() => handleAddVariant(product, variant)}
                        className="px-4 py-1.5 rounded-full bg-[#e0822d] hover:bg-[#f0933b] text-stone-950 font-extrabold text-xs transition-all shadow-md"
                      >
                        + {t('addToCart')}
                      </button>
                    ) : (
                      <span className="text-xs text-red-400 font-semibold">{t('outOfStock')}</span>
                    )}
                  </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
