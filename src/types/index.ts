export interface Brand {
  id: number
  name: string
  description: string
  logo?: string
}

export interface Product {
  id: number
  brandId: number
  name: string
  price: number
  image?: string
}

export interface ProductDetail extends Product {
  description: string
  stock: number
  category: string
}

export interface PaginationParams {
  page: number
  limit: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  totalPages: number
}
