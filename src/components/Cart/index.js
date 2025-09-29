import {useContext} from 'react'
import {Link} from 'react-router-dom'
import CartContext from '../../context/CartContext'
import CartItem from '../CartItem'
import CartSummaryWithPaymentPopup from '../CartSummaryWithPaymentPopup'

import './index.css'

const Cart = () => {
  const {cartList, removeAllCartItems} = useContext(CartContext)

  if (cartList.length === 0) {
    return (
      <div className="empty-cart-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-cart-empty-img.png"
          alt="cart empty"
          className="empty-cart-img"
        />
        <h1 className="empty-cart-heading">Your Cart Is Empty</h1>
        <Link to="/products">
          <button type="button" className="shop-now-btn">
            Shop Now
          </button>
        </Link>
      </div>
    )
  }

  // Calculate total and number of items
  const totalAmount = cartList.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  )
  const totalItems = cartList.length

  return (
    <div className="cart-container">
      <h1 className="cart-heading">My Cart</h1>
      <button
        type="button"
        className="remove-all-btn"
        onClick={removeAllCartItems}
      >
        Remove All
      </button>

      <ul className="cart-items-list">
        <li>
          {cartList.map(item => (
            <CartItem key={item.id} cartItemDetails={item} />
          ))}
        </li>
      </ul>

      <h1 className="cart-total">Order Total: Rs {totalAmount}/-</h1>
      <p className="cart-items-count">Number of Items: {totalItems}</p>

      <CartSummaryWithPaymentPopup
        totalAmount={totalAmount}
        totalItems={totalItems}
      />
    </div>
  )
}

export default Cart
