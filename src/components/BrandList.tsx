import React, { useState, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchBrands } from '../services/api'
import Pagination from './Pagination'
import { Link } from 'react-router-dom'
import LoadingSpinner from './LoadingSpinner'
import { EmptyState } from './EmptyState'
import { SearchBar } from './SearchFilter'
import ScrollToTop from './ScrollToTop'
import Breadcrumbs from './Breadcrumbs'

const BrandList: React.FC = () => {
  const [page, setPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const limit = 6

  const { data, isLoading, error } = useQuery({
    queryKey: ['brands', page, limit],
    queryFn: () => fetchBrands(page, limit),
  })

  // Filter brands based on search
  const filteredBrands = useMemo(() => {
    if (!data?.data) return []
    if (!searchQuery) return data.data

    return data.data.filter(
      (brand) =>
        brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        brand.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [data?.data, searchQuery])

  if (isLoading) return <LoadingSpinner />
  if (error) return <div className="error">❌ Error loading brands</div>

  const breadcrumbItems = [{ label: 'Home', path: '/' }]

  return (
    <div className="container">
      <Breadcrumbs items={breadcrumbItems} />

      <div className="page-header">
        <h1>🏷️ Brand Collection</h1>
        <p>Explore our amazing collection of premium brands</p>
      </div>

      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Search brands..."
      />

      {filteredBrands.length === 0 ? (
        <EmptyState
          title="No Brands Found"
          message="Try adjusting your search to find what you're looking for"
          icon="🔍"
        />
      ) : (
        <>
          <div className="brand-grid">
            {filteredBrands.map((brand, index) => (
              <div
                key={brand.id}
                className={`brand-card brand-card-${(index % 6) + 1}`}
              >
                <div className="brand-card-content">
                  <h3>{brand.name}</h3>
                  <p>{brand.description}</p>
                </div>
                <Link
                  to={`/brands/${brand.id}/products`}
                  className="brand-btn-link"
                >
                  <span>View Products →</span>
                </Link>
              </div>
            ))}
          </div>

          {data && data.totalPages > 1 && !searchQuery && (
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

export default BrandList
