# Brand Product App

Mini project aplikasi web untuk menampilkan daftar brand, product, dan detail product dengan pagination menggunakan TypeScript, React, dan TanStack Query.

## 📋 Daftar Isi

- [Jawaban Essay](#-jawaban-essay)
- [Teknologi yang Digunakan](#-teknologi-yang-digunakan)
- [Fitur Aplikasi](#-fitur-aplikasi)
- [Struktur Folder](#-struktur-folder)
- [Penjelasan Implementasi](#-penjelasan-implementasi)

---

## 📝 Jawaban Essay

### a. Jelaskan pemahaman Anda mengenai Props dengan Typescript?

**Props (Properties)** adalah cara untuk mengirimkan data dari parent component ke child component di React. Dengan TypeScript, kita bisa mendefinisikan tipe data dari props untuk memastikan type safety.

**Contoh implementasi di project ini:**

```typescript
// Interface untuk mendefinisikan tipe props
interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

// Component dengan typed props
const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  return (
    <div className="pagination">
      <button onClick={() => onPageChange(currentPage - 1)}>
        Previous
      </button>
      <span>Page {currentPage} of {totalPages}</span>
      <button onClick={() => onPageChange(currentPage + 1)}>
        Next
      </button>
    </div>
  )
}
```

**Keuntungan menggunakan Props dengan TypeScript:**

- **Type Safety**: TypeScript akan memberikan error jika kita melewatkan props yang salah tipe datanya
- **Auto-completion**: IDE akan memberikan suggestions saat menulis props
- **Better Documentation**: Interface props berfungsi sebagai dokumentasi kode
- **Refactoring Safety**: Mudah untuk refactor karena TypeScript akan mendeteksi breaking changes

---

### b. Jelaskan pemahaman Anda mengenai TanStack Query?

**TanStack Query** (sebelumnya React Query) adalah library untuk mengelola server state di React. Library ini menyediakan hooks untuk fetching, caching, synchronizing, dan updating server data.

**Konsep Utama TanStack Query:**

1. **Query**: Untuk fetching data (GET)
2. **Mutation**: Untuk mengubah data (POST, PUT, DELETE)
3. **Caching**: Menyimpan data di cache untuk mengurangi request
4. **Background Refetching**: Update data secara otomatis
5. **Loading & Error States**: Mengelola state loading dan error secara otomatis

**Implementasi di project ini:**

```typescript
// Setup QueryClient di main.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>
)
```

```typescript
// Menggunakan useQuery di component
import { useQuery } from '@tanstack/react-query'
import { fetchBrands } from '../services/api'

const BrandList: React.FC = () => {
  const [page, setPage] = useState(1)
  const limit = 6

  const { data, isLoading, error } = useQuery({
    queryKey: ['brands', page, limit], // Unique key untuk caching
    queryFn: () => fetchBrands(page, limit), // Function untuk fetch data
  })

  if (isLoading) return <LoadingSpinner />
  if (error) return <div>Error loading brands</div>

  return (
    <div>
      {data?.data.map(brand => (
        <div key={brand.id}>{brand.name}</div>
      ))}
    </div>
  )
}
```

**Keuntungan TanStack Query:**

- **Automatic Caching**: Data di-cache otomatis dengan queryKey
- **Automatic Background Updates**: Refresh data saat window focus
- **Request Deduplication**: Menghindari duplicate request
- **Loading & Error States**: State management built-in
- **Pagination Support**: Mudah implement pagination
- **DevTools**: Debugging tools yang powerful

**Query Key Strategy di project:**

- `['brands', page, limit]` - Cache terpisah untuk setiap page brands
- `['products', brandId, page, limit]` - Cache terpisah per brand dan page
- `['productDetail', productId]` - Cache terpisah per product detail

---

## 🚀 Teknologi yang Digunakan

- **React 19.1.1** - UI Library
- **TypeScript 5.9.3** - Type-safe JavaScript
- **Vite 7.1.7** - Build tool & dev server
- **TanStack Query 5.90.6** - Server state management
- **React Router DOM 7.9.5** - Routing
- **Axios 1.13.2** - HTTP client (optional, project ini menggunakan mock data)
- **ESLint & Prettier** - Code quality & formatting

---

## ✨ Fitur Aplikasi

### 1. **Brand List Page**

- Menampilkan daftar brand dengan pagination (6 items per page)
- Search functionality untuk filter brand
- Beautiful gradient card design untuk setiap brand
- Animasi hover dan loading states

### 2. **Product List Page**

- Menampilkan daftar product dari brand tertentu (5 items per page)
- Pagination untuk navigasi product
- Search products by name
- Filter products by price range:
  - Low to High / High to Low
  - Under Rp 1.000.000
  - Rp 1.000.000 - Rp 2.000.000
  - Above Rp 2.000.000

### 3. **Product Detail Page**

- Informasi lengkap product (name, price, description, stock, category)
- Image gallery dengan 4 view options
- Breadcrumb navigation
- Responsive design

### 4. **Additional Features**

- Breadcrumbs untuk navigasi
- Scroll to top button
- Loading spinner
- Empty state components
- Fully responsive design
- Beautiful UI with gradient backgrounds

---

## 📁 Struktur Folder

```
brand-product-app/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── BrandList.tsx          # Halaman list brand dengan pagination
│   │   ├── ProductList.tsx        # Halaman list product dengan pagination
│   │   ├── ProductDetail.tsx      # Halaman detail product
│   │   ├── Pagination.tsx         # Component pagination
│   │   ├── LoadingSpinner.tsx     # Component loading
│   │   ├── EmptyState.tsx         # Component empty state
│   │   ├── SearchFilter.tsx       # Component search & filter
│   │   ├── ScrollToTop.tsx        # Button scroll to top
│   │   └── Breadcrumbs.tsx        # Component breadcrumb navigation
│   ├── services/
│   │   └── api.ts                 # API functions dengan mock data
│   ├── types/
│   │   └── index.ts               # TypeScript interfaces & types
│   ├── App.tsx                    # Main app component dengan routing
│   ├── main.tsx                   # Entry point dengan QueryClient setup
│   └── index.css                  # Global styles
├── .eslintrc.js                   # ESLint configuration
├── .prettierrc                    # Prettier configuration
├── tsconfig.json                  # TypeScript configuration
├── tsconfig.app.json              # TypeScript app configuration
├── tsconfig.node.json             # TypeScript node configuration
├── vite.config.ts                 # Vite configuration
├── package.json                   # Dependencies & scripts
└── README.md                      # Dokumentasi (file ini)
```

---

## 🔍 Penjelasan Implementasi

### 1. **Routing Setup (App.tsx)**

```typescript
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BrandList />} />
        <Route path="/brands/:brandId/products" element={<ProductList />} />
        <Route path="/products/:productId" element={<ProductDetail />} />
      </Routes>
    </BrowserRouter>
  )
}
```

### 2. **TanStack Query Setup (main.tsx)**

```typescript
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>
)
```

### 3. **API Service dengan Mock Data (services/api.ts)**

Project ini menggunakan mock data untuk simulasi API:

```typescript
// Mock data brands
const mockBrands: Brand[] = [
  { id: 1, name: 'Nike', description: 'Sports brand' },
  { id: 2, name: 'Adidas', description: 'Athletic brand' },
  // ... dst
]

// Function dengan delay untuk simulasi network request
export const fetchBrands = async (page: number, limit: number) => {
  await delay(500) // Simulasi network delay
  // Pagination logic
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
```

### 4. **Pagination Implementation**

Setiap halaman list (Brand & Product) menggunakan pagination:

```typescript
const [page, setPage] = useState(1)
const limit = 6

const { data, isLoading, error } = useQuery({
  queryKey: ['brands', page, limit],
  queryFn: () => fetchBrands(page, limit),
})

// Pagination component
<Pagination
  currentPage={page}
  totalPages={data.totalPages}
  onPageChange={setPage}
/>
```

### 5. **TypeScript Types (types/index.ts)**

```typescript
export interface Brand {
  id: number
  name: string
  description: string
}

export interface Product {
  id: number
  brandId: number
  name: string
  price: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  totalPages: number
}
```

### 6. **Search & Filter Implementation**

```typescript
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
```

---

## 🎨 Styling

Project ini menggunakan **custom CSS** dengan:

- Gradient backgrounds
- Glassmorphism effects
- Smooth animations
- Responsive design
- Beautiful card designs dengan berbagai warna gradient

---

## 📱 Responsive Design

Aplikasi fully responsive dengan breakpoints:

- Desktop: > 1024px
- Tablet: 768px - 1024px
- Mobile: < 768px

---

## 📧 Contact

- Email: wildanalfandi044@gmail.com
- WhatsApp: +62895610421014

---

## 📝 Notes

- Project ini menggunakan **mock data**, tidak ada real API
- Data di-cache oleh TanStack Query untuk performa yang lebih baik
- Pagination di-reset saat menggunakan search/filter
- Semua komponen menggunakan TypeScript untuk type safety
