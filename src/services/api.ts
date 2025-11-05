import type { Brand, Product, ProductDetail, PaginatedResponse } from '../types'

// Mock data
const mockBrands: Brand[] = [
  { id: 1, name: 'Nike', description: 'Sports brand' },
  { id: 2, name: 'Adidas', description: 'Athletic brand' },
  { id: 3, name: 'Puma', description: 'Sportswear brand' },
  { id: 4, name: 'Reebok', description: 'Fitness brand' },
  { id: 5, name: 'New Balance', description: 'Running brand' },
  { id: 6, name: 'Under Armour', description: 'Performance brand' },
]

const mockProducts: Product[] = [
  // Nike Products (brandId: 1)
  { id: 1, brandId: 1, name: 'Nike Air Max', price: 1500000 },
  { id: 2, brandId: 1, name: 'Nike Jordan', price: 2000000 },
  { id: 3, brandId: 1, name: 'Nike Blazer', price: 1200000 },
  { id: 4, brandId: 1, name: 'Nike Cortez', price: 1100000 },
  { id: 5, brandId: 1, name: 'Nike Dunk', price: 1800000 },
  { id: 6, brandId: 1, name: 'Nike Air Force 1', price: 1400000 },

  // Adidas Products (brandId: 2)
  { id: 7, brandId: 2, name: 'Adidas Ultraboost', price: 1800000 },
  { id: 8, brandId: 2, name: 'Adidas Superstar', price: 1300000 },
  { id: 9, brandId: 2, name: 'Adidas Stan Smith', price: 1100000 },
  { id: 10, brandId: 2, name: 'Adidas NMD', price: 1600000 },
  { id: 11, brandId: 2, name: 'Adidas Gazelle', price: 1200000 },
  { id: 12, brandId: 2, name: 'Adidas Yeezy', price: 3000000 },

  // Puma Products (brandId: 3)
  { id: 13, brandId: 3, name: 'Puma Suede', price: 1000000 },
  { id: 14, brandId: 3, name: 'Puma RS-X', price: 1300000 },
  { id: 15, brandId: 3, name: 'Puma Cali', price: 1100000 },
]

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const fetchBrands = async (
  page: number,
  limit: number
): Promise<PaginatedResponse<Brand>> => {
  await delay(500)
  const start = (page - 1) * limit
  const end = start + limit
  const paginatedData = mockBrands.slice(start, end)

  return {
    data: paginatedData,
    total: mockBrands.length,
    page,
    totalPages: Math.ceil(mockBrands.length / limit),
  }
}

export const fetchProductsByBrand = async (
  brandId: number,
  page: number,
  limit: number
): Promise<PaginatedResponse<Product>> => {
  await delay(500)
  const filtered = mockProducts.filter((p) => p.brandId === brandId)
  const start = (page - 1) * limit
  const end = start + limit
  const paginatedData = filtered.slice(start, end)

  return {
    data: paginatedData,
    total: filtered.length,
    page,
    totalPages: Math.ceil(filtered.length / limit),
  }
}

export const fetchProductDetail = async (
  productId: number
): Promise<ProductDetail> => {
  await delay(500)
  const product = mockProducts.find((p) => p.id === productId)

  if (!product) throw new Error('Product not found')

  return {
    ...product,
    description:
      'High-quality product with premium materials and excellent craftsmanship. Perfect for daily use and special occasions.',
    stock: 100,
    category: 'Footwear',
  }
}
