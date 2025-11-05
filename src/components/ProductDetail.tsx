import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchProductDetail } from '../services/api'
import LoadingSpinner from './LoadingSpinner'
import ScrollToTop from './ScrollToTop'
import Breadcrumbs from './Breadcrumbs'

const ProductDetail: React.FC = () => {
  const { productId } = useParams<{ productId: string }>()
  const navigate = useNavigate()
  const [selectedImage, setSelectedImage] = useState(0)

  const { data, isLoading, error } = useQuery({
    queryKey: ['productDetail', productId],
    queryFn: () => fetchProductDetail(Number(productId)),
    enabled: !!productId,
  })

  const galleryImages = [
    { id: 1, emoji: '🖼️', label: 'Main View' },
    { id: 2, emoji: '👟', label: 'Side View' },
    { id: 3, emoji: '📸', label: 'Detail View' },
    { id: 4, emoji: '🎨', label: 'Color View' },
  ]

  if (isLoading) return <LoadingSpinner />
  if (error) return <div className="error">❌ Error loading product detail</div>

  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: `/brands/${data?.brandId}/products` },
    { label: data?.name || 'Detail' },
  ]

  return (
    <div className="container">
      <Breadcrumbs items={breadcrumbItems} />

      <button onClick={() => navigate(-1)} className="back-button">
        ← Back
      </button>

      <div className="page-header">
        <h1>Product Detail</h1>
      </div>

      {data && (
        <div className="product-detail-wrapper">
          {/* Product Image Section with Gallery */}
          <div className="product-image-section">
            <div className="product-image-placeholder">
              <span className="image-icon-large">
                {galleryImages[selectedImage].emoji}
              </span>
              <p>{galleryImages[selectedImage].label}</p>
            </div>

            {/* Image Gallery Thumbnails */}
            <div className="image-gallery">
              {galleryImages.map((img, index) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImage(index)}
                  className={`gallery-thumb ${selectedImage === index ? 'active' : ''}`}
                >
                  <span className="gallery-thumb-icon">{img.emoji}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Product Info Section */}
          <div className="product-info-section">
            <h2 className="product-detail-title">{data.name}</h2>

            <div className="product-detail-price">
              Rp {data.price.toLocaleString('id-ID')}
            </div>

            <div className="product-detail-divider"></div>

            <div className="product-detail-info">
              <div className="info-row">
                <span className="info-label">Category:</span>
                <span className="info-value">{data.category}</span>
              </div>

              <div className="info-row">
                <span className="info-label">Stock:</span>
                <span className="info-value">{data.stock} units available</span>
              </div>

              <div className="info-row">
                <span className="info-label">Product ID:</span>
                <span className="info-value">#{data.id}</span>
              </div>
            </div>

            <div className="product-detail-divider"></div>

            <div className="product-description-section">
              <h3 className="description-title">Description</h3>
              <p className="description-text">{data.description}</p>
            </div>

            <button className="btn-add-to-cart">🛒 Add to Cart</button>
          </div>
        </div>
      )}

      <ScrollToTop />
    </div>
  )
}

export default ProductDetail
