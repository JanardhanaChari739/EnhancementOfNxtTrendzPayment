import {useState} from 'react'
import Popup from 'reactjs-popup'

import './index.css'

const CartSummaryWithPaymentPopup = ({total, count}) => {
  const [selectedPayment, setSelectedPayment] = useState('')
  const [orderPlaced, setOrderPlaced] = useState(false)

  const handlePaymentChange = event => {
    setSelectedPayment(event.target.value)
  }

  const handleConfirmOrder = () => {
    if (selectedPayment === 'cod') {
      setOrderPlaced(true)
    }
  }

  return (
    <div className="cart-summary-container">
      <h1 className="order-total">Order Total: Rs {total}/-</h1>
      <p className="items-count">{count} Items in cart</p>

      <Popup
        modal
        trigger={
          <button type="button" className="checkout-button">
            Checkout
          </button>
        }
        className="popup-content"
      >
        {close => (
          <div className="payment-popup">
            {orderPlaced ? (
              <div className="success-message">
                <h2>Your order has been placed successfully</h2>
                <button type="button" className="close-button" onClick={close}>
                  Close
                </button>
              </div>
            ) : (
              <>
                <h2>Select Payment Method</h2>
                <div className="payment-options">
                  <label>
                    <input type="radio" value="card" disabled /> Card
                  </label>
                  <label>
                    <input type="radio" value="netbanking" disabled /> Net
                    Banking
                  </label>
                  <label>
                    <input type="radio" value="upi" disabled /> UPI
                  </label>
                  <label>
                    <input type="radio" value="wallet" disabled /> Wallet
                  </label>
                  <label>
                    <input
                      type="radio"
                      value="cod"
                      checked={selectedPayment === 'cod'}
                      onChange={handlePaymentChange}
                    />{' '}
                    Cash on Delivery
                  </label>
                </div>

                <div className="order-summary">
                  <p>Total Items: {count}</p>
                  <p>Total Price: Rs {total}/-</p>
                </div>

                <button
                  type="button"
                  className="confirm-button"
                  disabled={selectedPayment !== 'cod'}
                  onClick={handleConfirmOrder}
                >
                  Confirm Order
                </button>
                <button type="button" className="close-button" onClick={close}>
                  Cancel
                </button>
              </>
            )}
          </div>
        )}
      </Popup>
    </div>
  )
}

export default CartSummaryWithPaymentPopup
