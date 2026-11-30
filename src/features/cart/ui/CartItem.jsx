import { useDispatch, useSelector } from 'react-redux'
import {
  removeFromCart,
  selectCheckoutStatus,
  updateCartItemQuantity,
} from '../../../entities/cart/model/cartSlice'
import { formatCurrency } from '../../../shared/lib/formatCurrency'

function CartItem({ item }) {
  const dispatch = useDispatch()
  const isCheckingOut = useSelector(selectCheckoutStatus) === 'loading'

  const updateQuantity = (quantity) => {
    dispatch(updateCartItemQuantity({ id: item.id, quantity }))
  }

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />
      <div className="item-details">
        <h4>{item.name}</h4>
        <p>{formatCurrency(item.price)}</p>
        <div className="quantity-controls" aria-label={`Количество товара ${item.name}`}>
          <button
            type="button"
            aria-label={`Уменьшить количество: ${item.name}`}
            disabled={item.quantity <= 1 || isCheckingOut}
            onClick={() => updateQuantity(item.quantity - 1)}
          >
            -
          </button>
          <span>{item.quantity}</span>
          <button
            type="button"
            aria-label={`Увеличить количество: ${item.name}`}
            disabled={isCheckingOut}
            onClick={() => updateQuantity(item.quantity + 1)}
          >
            +
          </button>
        </div>
      </div>
      <button
        type="button"
        className="remove-btn"
        disabled={isCheckingOut}
        onClick={() => dispatch(removeFromCart(item.id))}
      >
        Удалить
      </button>
    </div>
  )
}

export default CartItem
