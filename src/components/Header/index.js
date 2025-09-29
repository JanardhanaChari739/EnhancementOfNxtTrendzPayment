import {Link} from 'react-router-dom'
import {useContext} from 'react'
import CartContext from '../../context/CartContext'

import './index.css'

const Header = () => {
  const {cartList} = useContext(CartContext)

  const cartItemsCount = cartList.length

  return (
    <nav className="nav-bar">
      <Link to="/">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
          alt="website logo"
          className="website-logo"
        />
      </Link>
      <ul className="nav-links">
        <li>
          <Link to="/products">Products</Link>
        </li>
        <li>
          <Link to="/cart">
            Cart <span className="cart-count">{cartItemsCount}</span>
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Header
