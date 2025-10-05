import {FaStar, FaMapMarkerAlt, FaBriefcase} from 'react-icons/fa'
import './index.css'

const SimilarJobItem = props => {
  const {jobDetails} = props
  const {
    companyLogoUrl,
    title,
    rating,
    jobDescription,
    location,
    employmentType,
  } = jobDetails

  return (
    <li className="Similar-job-item">
      <div className="logo-title-rating-conatainer">
        <img
          src={companyLogoUrl}
          alt="similar job company logo"
          className="company-logo"
        />
        <div className="title-rating-conatainer">
          <h1 className="job-title">{title}</h1>
          <div className="rating-container">
            <FaStar className="star-icon" />
            <p className="rating-text">{rating}</p>
          </div>
        </div>
      </div>
      <h1 className="description-heading">Description</h1>
      <p className="job-description">{jobDescription}</p>
      <div className="location-employment-container">
        <div className="location-container">
          <FaMapMarkerAlt className="location-icon" />
          <p className="location-text">{location}</p>
        </div>
        <div className="employment-type-container">
          <FaBriefcase className="employment-icon" />
          <p className="employment-text">{employmentType}</p>
        </div>
      </div>
    </li>
  )
}

export default SimilarJobItem
