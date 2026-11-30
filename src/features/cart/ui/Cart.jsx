import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  checkout,
  selectCartItems,
  selectCartSummary,
  selectCheckoutError,
  selectCheckoutStatus,
  selectLastOrderId,
} from '../../../entities/cart/model/cartSlice'
import { formatCurrency } from '../../../shared/lib/formatCurrency'
import CartItem from './CartItem'

function Cart() {
  const dispatch = useDispatch()
  const items = useSelector(selectCartItems)
  const { itemCount, totalPrice } = useSelector(selectCartSummary)
  const checkoutStatus = useSelector(selectCheckoutStatus)
  const checkoutError = useSelector(selectCheckoutError)
  const lastOrderId = useSelector(selectLastOrderId)

  const [isOpen, setIsOpen] = useState(false)
  const isCheckingOut = checkoutStatus === 'loading'

  return (
    <aside className="cart" aria-label="Корзина покупок">
      <button
        type="button"
        className="cart-toggle"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((isVisible) => !isVisible)}
      >
        Корзина ({itemCount})
      </button>

      {isOpen && (
        <div className="cart-dropdown">
          <div className="cart-header">
            <h3>Корзина</h3>
            <button type="button" aria-label="Закрыть корзину" onClick={() => setIsOpen(false)}>
              ×
            </button>
          </div>

          <div className="cart-items">
            {items.length === 0 ? (
              <p>Корзина пуста</p>
            ) : (
              items.map((item) => <CartItem key={item.id} item={item} />)
            )}
          </div>

          {checkoutStatus === 'succeeded' && (
            <p role="status">Заказ №{lastOrderId} успешно оформлен!</p>
          )}
          {checkoutStatus === 'failed' && (
            <p role="alert">Не удалось оформить заказ: {checkoutError}</p>
          )}

          <div className="cart-footer">
            <div className="total">Итого: {formatCurrency(totalPrice)}</div>
            <button
              type="button"
              className="checkout-btn"
              onClick={() => dispatch(checkout())}
              disabled={items.length === 0 || isCheckingOut}
            >
              {isCheckingOut ? 'Оформляем...' : 'Оформить заказ'}
            </button>
          </div>
        </div>
      )}
    </aside>
  )
}

export default Cart
