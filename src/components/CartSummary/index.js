// Write your code here
import {Component} from 'react'
import CartContext from '../../context/CartContext'
import './index.css'

class CartSummary extends Component {
  render() {
    return (
      <CartContext.Consumer>
        {value => {
          const {cartList} = value

          const totalItems = cartList.length

          let total = 0

          cartList.forEach(eachCartItem => {
            total += eachCartItem.price * eachCartItem.quantity
          })

          return (
            <div className="cart-summary">
              <h1 className="order-total">
                Order Total: <span className="total-amount">Rs {total}/-</span>
              </h1>
              <p className="items-count">{totalItems} Items in cart</p>
              <button type="button" className="checkout-button">
                Checkout
              </button>
            </div>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default CartSummary
