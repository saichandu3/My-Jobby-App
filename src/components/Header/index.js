import {Link, withRouter} from 'react-router-dom'

import Cookies from 'js-cookie'
import {FiLogOut, FiBriefcase} from 'react-icons/fi'
import {FaHome} from 'react-icons/fa'

import './index.css'

const Header = props => {
  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <nav className="nav-header">
      <div className="nav-content">
        <div className="nav-bar-mobile-logo-container">
          <Link to="/">
            <img
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
              className="website-logo"
            />
          </Link>
          <ul className="nav-menu">
            <Link to="/">
              <li className="nav-menu-item">Home</li>
            </Link>
            <Link to="/jobs">
              <li className="nav-menu-item">Jobs</li>
            </Link>
          </ul>
          <button
            type="button"
            className="logout-desktop-btn"
            onClick={onClickLogout}
          >
            Logout
          </button>
        </div>
        <div className="nav-menu-mobile">
          <ul className="nav-bar-mobile-icons-container">
            <Link to="/">
              <li className="nav-menu-item-mobile">
                <FaHome className="nav-item-mobile-link" />
              </li>
            </Link>
            <Link to="/jobs">
              <li className="nav-menu-item-mobile">
                <FiBriefcase />
              </li>
            </Link>
          </ul>
          <button
            type="button"
            className="nav-mobile-btn"
            onClick={onClickLogout}
          >
            <FiLogOut />
          </button>
        </div>
      </div>
    </nav>
  )
}

export default withRouter(Header)
