import {Component} from 'react'
import Cookies from 'js-cookie'
import LoaderComponent from '../Loader'
import {apiStatusConstants} from '../Constants'

import './index.css'

class ProfileDetails extends Component {
  state = {
    profileData: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getProfileDetails()
  }

  getProfileDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.loading})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl1 = 'https://apis.ccbp.in/profile'
    const options1 = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(apiUrl1, options1)

    if (response.ok === true) {
      const fetchedData = await response.json()
      const profileDetails = {
        name: fetchedData.profile_details.name,
        profileImageUrl: fetchedData.profile_details.profile_image_url,
        shortBio: fetchedData.profile_details.short_bio,
      }
      this.setState({
        profileData: profileDetails,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderSuccessView = () => {
    const {profileData} = this.state
    const {name, profileImageUrl, shortBio} = profileData
    return (
      <div className="profile-container">
        <img src={profileImageUrl} alt="profile" className="profile-image" />
        <h1 className="profile-name">{name}</h1>
        <p className="profile-bio">{shortBio}</p>
      </div>
    )
  }

  renderView = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.loading:
        return <LoaderComponent />
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.failure:
        return (
          <div className="profile-failure-container">
            <button
              type="button"
              className="profile-retry-button"
              onClick={this.getProfileDetails}
            >
              Retry
            </button>
          </div>
        )
      default:
        return null
    }
  }

  render() {
    return <div className="profile-deatils-section">{this.renderView()}</div>
  }
}

export default ProfileDetails
