import React, { useState, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useParams, Link } from 'react-router-dom'
import { fetchProductsByBrand } from '../services/api'
import Pagination from './Pagination'
import LoadingSpinner from './LoadingSpinner'
import { EmptyState } from './EmptyState'
import { SearchBar, PriceFilter } from './SearchFilter'
import ScrollToTop from './ScrollToTop'
import Breadcrumbs from './Breadcrumbs'

const ProductList: React.FC = () => {
  const { brandId } = useParams<{ brandId: string }>()
  const [page, setPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [priceFilter, setPriceFilter] = useState('')
  const limit = 5

  const { data, isLoading, error } = useQuery({
    queryKey: ['products', brandId, page, limit],
    queryFn: () => fetchProductsByBrand(Number(brandId), page, limit),
    enabled: !!brandId,
  })

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    if (!data?.data) return []
    let products = [...data.data]

    // Search filter
    if (searchQuery) {
      products = products.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Price filter
    if (priceFilter === 'low-high') {
      products.sort((a, b) => a.price - b.price)
    } else if (priceFilter === 'high-low') {
      products.sort((a, b) => b.price - a.price)
    } else if (priceFilter === 'under-1m') {
      products = products.filter((p) => p.price < 1000000)
    } else if (priceFilter === '1m-2m') {
      products = products.filter(
        (p) => p.price >= 1000000 && p.price <= 2000000
      )
    } else if (priceFilter === 'above-2m') {
      products = products.filter((p) => p.price > 2000000)
    }

    return products
  }, [data?.data, searchQuery, priceFilter])

  if (isLoading) return <LoadingSpinner />
  if (error) return <div className="error">❌ Error loading products</div>

  const breadcrumbItems = [{ label: 'Home', path: '/' }, { label: 'Products' }]

  return (
    <div className="container">
      <Breadcrumbs items={breadcrumbItems} />

      <Link to="/" className="back-button">
        ← Back to Brands
      </Link>

      <div className="page-header">
        <h1>Products</h1>
      </div>

      <div className="filter-controls">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search products..."
        />
        <PriceFilter value={priceFilter} onChange={setPriceFilter} />
      </div>

      {filteredProducts.length === 0 ? (
        <EmptyState
          title="No Products Found"
          message="Try adjusting your filters or search query"
          icon="📦"
        />
      ) : (
        <>
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <div style={{ flex: 1 }}>
                  <h3>{product.name}</h3>
                  <div className="product-price">
                    Price: Rp {product.price.toLocaleString('id-ID')}
                  </div>
                </div>
                <Link to={`/products/${product.id}`} className="btn-link">
                  <span>View Detail</span>
                </Link>
              </div>
            ))}
          </div>

          {data && data.totalPages > 1 && !searchQuery && !priceFilter && (
            <Pagination
              currentPage={page}
              totalPages={data.totalPages}
              onPageChange={setPage}
            />
          )}
        </>
      )}

      <ScrollToTop />
    </div>
  )
}

export default ProductList
