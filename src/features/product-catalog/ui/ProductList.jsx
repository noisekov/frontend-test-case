import { useMemo, useState } from 'react'
import { useDebounce } from '../../../shared/hooks/useDebounce'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchProducts,
  selectProducts,
  selectProductsError,
  selectProductsStatus,
} from '../../../entities/product/model/productSlice'
import ProductCard from './ProductCard'

const categories = [
  { value: 'all', label: 'Все категории' },
  { value: 'phones', label: 'Телефоны' },
  { value: 'laptops', label: 'Ноутбуки' },
  { value: 'tablets', label: 'Планшеты' },
]

function ProductList() {
  const dispatch = useDispatch()
  const products = useSelector(selectProducts)
  const status = useSelector(selectProductsStatus)
  const error = useSelector(selectProductsError)

  const [searchTerm, setSearchTerm] = useState('')
  const debouncedSearchTerm = useDebounce(searchTerm, 300)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('name')
  const [showFilters, setShowFilters] = useState(true)

  const filteredProducts = useMemo(() => {
    const normalizedSearch = debouncedSearchTerm.trim().toLocaleLowerCase()

    return products
      .filter((product) => {
        const matchesSearch = product.name.toLocaleLowerCase().includes(normalizedSearch)
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
        return matchesSearch && matchesCategory
      })
      .sort((first, second) => {
        if (sortBy === 'price') return first.price - second.price
        return first.name.localeCompare(second.name)
      })
  }, [products, debouncedSearchTerm, selectedCategory, sortBy])

  if (status === 'idle' || status === 'loading') {
    return <div className="loading">Загрузка товаров...</div>
  }

  if (status === 'failed') {
    return (
      <div className="loading" role="alert">
        <p>Не удалось загрузить товары: {error}</p>
        <button type="button" onClick={() => dispatch(fetchProducts())}>
          Повторить
        </button>
      </div>
    )
  }

  return (
    <section className="product-list" aria-label="Каталог товаров">
      <div className="filters">
        <div className="search">
          <input
            type="search"
            placeholder="Поиск товаров..."
            aria-label="Поиск товаров"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <div className="filter-controls">
          <button
            type="button"
            aria-expanded={showFilters}
            onClick={() => setShowFilters((isVisible) => !isVisible)}
          >
            {showFilters ? 'Скрыть фильтры' : 'Показать фильтры'}
          </button>

          {showFilters && (
            <>
              <select
                aria-label="Категория товаров"
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
              >
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>

              <select
                aria-label="Сортировка товаров"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
              >
                <option value="name">По названию</option>
                <option value="price">По цене</option>
              </select>
            </>
          )}
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="products">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="loading" role="status">Товары не найдены</p>
      )}
    </section>
  )
}

export default ProductList
