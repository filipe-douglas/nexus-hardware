export interface Product {
  id: number
  name: string
  brand: string
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  category: string
  subcategory: string
  image: string
  badge?: 'new' | 'sale' | 'hot' | 'bestseller'
  inStock: boolean
  specs: Record<string, string>
  description: string
}

export interface Category {
  id: string
  name: string
  icon: string
  count: number
  subcategories: string[]
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface FilterState {
  category: string
  subcategory: string
  priceMin: number
  priceMax: number
  brands: string[]
  inStockOnly: boolean
  sortBy: SortOption
}

export type SortOption =
  | 'relevance'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'newest'

export interface BannerItem {
  id: number
  title: string
  subtitle: string
  cta: string
  tag: string
  accentColor: string
}
