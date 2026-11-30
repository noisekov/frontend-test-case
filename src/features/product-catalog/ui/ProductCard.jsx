import { memo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, selectCheckoutStatus } from '../../../entities/cart/model/cartSlice'
import { formatCurrency } from '../../../shared/lib/formatCurrency'

function ProductCard({ product }) {
  const dispatch = useDispatch()
  const isCheckingOut = useSelector(selectCheckoutStatus) === 'loading'

  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className="price">{formatCurrency(product.price)}</div>
      <button
        type="button"
        disabled={isCheckingOut}
        onClick={() => dispatch(addToCart(product))}
      >
        Добавить в корзину
      </button>
    </article>
  )
}

export default memo(ProductCard)
