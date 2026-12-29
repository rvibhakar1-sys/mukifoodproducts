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

const FALLBACK_IMAGE = '/images/nattu-sakkarai-hero.jpg'

function resolveProductImage(imagesJson: string): string {
  try {
    const parsed = JSON.parse(imagesJson || '[]')
    const first = Array.isArray(parsed) ? parsed[0] : ''
    if (!first || first === '/images/jaggery-1.jpg' || first === '/images/jaggery-2.jpg' || first === '/images/placeholder.jpg') {
      return FALLBACK_IMAGE
    }
    return first
  } catch {
    return FALLBACK_IMAGE
  }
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
      image: resolveProductImage(p.images),
      maxStock: v.stock,
    })
    showToast(lang === 'en' ? 'Added to cart!' : 'கூடையில் சேர்க்கப்பட்டது!')
  }

  // Flatten product variants into shop cards (e.g., Nattu Sakarai 250g / 500g / 1 Kg)
  const variantCards = products.flatMap(p =>
    p.variants.map((v, idx) => ({ product: p, variant: v, idx }))
  )

  return (
    <section className="min-h-[calc(100vh-80px)] bg-gradient-to-b from-cream-50 to-whgit ite py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-earth-900">
            {lang === 'en' ? 'Shop' : 'கடை'} — <span className="text-jaggery-600">MUKIPRODUCTS</span>
          </h1>
          <div className="mt-3 w-20 h-1 bg-gradient-to-r from-jaggery-400 to-jaggery-600 rounded-full" />
          <p className="mt-3 text-sm sm:text-base text-earth-500 max-w-2xl">
            {lang === 'en'
              ? '100% Pure Cane Jaggery Powder — no food additives, no preservatives, slow-cooked in traditional iron pans.'
              : 'உணவு சேர்க்கைகள் மற்றும் ரசாயனம் இல்லாமல், பாரம்பரிய முறையில் சுத்தமாக தயாரிக்கப்படும் 100% இயற்கை நாட்டு சர்க்கரை.'}
          </p>
        </div>

        {/* Search & Category Filters */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-10">
          <input
            type="text"
            placeholder={t('search')}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-field sm:max-w-xs bg-white"
          />
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setCategory('')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                !category
                  ? 'bg-jaggery-600 text-white shadow-sm'
                  : 'bg-white border border-cream-200 text-earth-600 hover:border-jaggery-300'
              }`}
            >
              {lang === 'en' ? 'All' : 'அனைத்தும்'}
            </button>
            {categories.map(c => (
              <button
                key={c.id}
                onClick={() => setCategory(c.slug)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  category === c.slug
                    ? 'bg-jaggery-600 text-white shadow-sm'
                    : 'bg-white border border-cream-200 text-earth-600 hover:border-jaggery-300'
                }`}
              >
                {lang === 'en' ? c.nameEn : c.nameTa}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="product-card">
                <div className="h-52 animate-shimmer" />
                <div className="p-6 space-y-3">
                  <div className="h-6 w-3/4 animate-shimmer rounded" />
                  <div className="h-4 w-1/2 animate-shimmer rounded" />
                  <div className="h-8 w-1/3 animate-shimmer rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : variantCards.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-cream-200 max-w-xl mx-auto">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-lg text-earth-500">{t('noResults')}</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {variantCards.map(({ product, variant, idx }) => {
              const isPopular = idx === 1
              const imgSrc = resolveProductImage(product.images)
              return (
                <div
                  key={variant.id}
                  className={`product-card group overflow-hidden flex flex-col justify-between bg-white ${
                    isPopular ? 'ring-2 ring-jaggery-400' : ''
                  }`}
                >
                  <div>
                    <Link href={`/products/${product.slug}`} className="block relative h-52 bg-jaggery-950 overflow-hidden">
                      <Image
                        src={imgSrc}
                        alt={`${lang === 'en' ? product.nameEn : product.nameTa} — ${lang === 'en' ? variant.nameEn : variant.nameTa}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span
                        className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                          isPopular
                            ? 'bg-jaggery-600 text-white'
                            : 'bg-white/95 text-jaggery-700'
                        }`}
                      >
                        {isPopular
                          ? lang === 'en' ? '★ Most Popular' : '★ அதிகம் விற்பனை'
                          : variant.price >= 500
                          ? lang === 'en' ? 'Free Delivery' : 'இலவச டெலிவரி'
                          : lang === 'en' ? '100% Pure' : '100% சுத்தம்'}
                      </span>
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-earth-950/80 text-amber-100 text-xs font-bold">
                        {lang === 'en' ? variant.nameEn : variant.nameTa}
                      </span>
                    </Link>

                    <div className="p-6 pb-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-jaggery-600 bg-jaggery-50 px-2.5 py-1 rounded-full">
                          {lang === 'en' ? product.category.nameEn : product.category.nameTa}
                        </span>
                        <span className={`text-xs font-semibold ${variant.stock > 0 ? 'text-cane-600' : 'text-red-500'}`}>
                          {variant.stock > 0 ? (lang === 'en' ? 'In Stock' : 'கையிருப்பில்') : t('outOfStock')}
                        </span>
                      </div>

                      <Link href={`/products/${product.slug}`}>
                        <h3 className="mt-3 text-xl font-bold text-earth-900 hover:text-jaggery-600 transition-colors">
                          {lang === 'en' ? product.nameEn : product.nameTa} — {lang === 'en' ? variant.nameEn : variant.nameTa}
                        </h3>
                      </Link>
                      <p className="mt-2 text-sm text-earth-500 line-clamp-2">
                        {lang === 'en' ? product.descriptionEn : product.descriptionTa}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex items-center justify-between">
                    <p className="text-2xl font-bold text-jaggery-600">
                      {formatPrice(variant.price)}
                    </p>
                    {variant.stock > 0 ? (
                      <button
                        onClick={() => handleAddVariant(product, variant)}
                        className="btn-primary text-sm px-4 py-2"
                      >
                        {t('addToCart')}
                      </button>
                    ) : (
                      <span className="text-sm text-red-500 font-medium">{t('outOfStock')}</span>
                    )}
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
