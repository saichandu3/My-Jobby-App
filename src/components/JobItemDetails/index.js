import {Component} from 'react'
import Cookies from 'js-cookie'
import {
  FaStar,
  FaMapMarkerAlt,
  FaBriefcase,
  FaExternalLinkAlt,
} from 'react-icons/fa'

import Header from '../Header'
import LoaderComponent from '../Loader'
import FailureView from '../FailureView'
import SimilarJobItem from '../SimilarJobItem'
import {apiStatusConstants} from '../Constants'

import './index.css'

class JobItemDetails extends Component {
  state = {
    jobDetails: [],
    similarJobs: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getJobData()
  }

  getJobData = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    this.setState({apiStatus: apiStatusConstants.loading})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)

    if (response.ok === true) {
      const fetchedData = await response.json()
      const jobDetails = fetchedData.job_details
      const similarJobs = fetchedData.similar_jobs

      const formattedJobDetails = {
        companyLogoUrl: jobDetails.company_logo_url,
        companyWebsiteUrl: jobDetails.company_website_url,
        employmentType: jobDetails.employment_type,
        id: jobDetails.id,
        jobDescription: jobDetails.job_description,
        location: jobDetails.location,
        packagePerAnnum: jobDetails.package_per_annum,
        rating: jobDetails.rating,
        title: jobDetails.title,
        lifeAtCompany: {
          description: jobDetails.life_at_company.description,
          imageUrl: jobDetails.life_at_company.image_url,
        },
        skills: jobDetails.skills.map(skill => ({
          name: skill.name,
          imageUrl: skill.image_url,
        })),
      }

      const formattedSimilarJobs = similarJobs.map(job => ({
        companyLogoUrl: job.company_logo_url,
        employmentType: job.employment_type,
        id: job.id,
        jobDescription: job.job_description,
        location: job.location,
        rating: job.rating,
        title: job.title,
      }))

      this.setState({
        jobDetails: formattedJobDetails,
        similarJobs: formattedSimilarJobs,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onRetry = () => {
    this.getJobData()
  }

  renderSkills = skills => (
    <div className="skills-container">
      <h1 className="skills-heading">Skills</h1>
      <ul className="skills-list">
        {skills.map(skill => (
          <li className="skill-item" key={skill.name}>
            <img
              src={skill.imageUrl}
              alt={skill.name}
              className="skill-image"
            />
            <p className="skill-name">{skill.name}</p>
          </li>
        ))}
      </ul>
    </div>
  )

  renderJobDetails = () => {
    const {jobDetails, similarJobs} = this.state
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      location,
      packagePerAnnum,
      rating,
      title,
      lifeAtCompany,
      skills,
    } = jobDetails

    return (
      <div className="job-details-success-view">
        <div className="job-details-card">
          <div className="logo-title-rating-container">
            <img
              src={companyLogoUrl}
              alt="job details company logo"
              className="company-logo"
            />
            <div className="title-rating-container">
              <h1 className="job-title">{title}</h1>
              <div className="rating-container">
                <FaStar className="star-icon" />
                <p className="rating-text">{rating}</p>
              </div>
            </div>
          </div>
          <div className="location-package-container">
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
            <p className="package-text">{packagePerAnnum}</p>
          </div>
          <hr className="separator" />
          <div className="description-visit-container">
            <h1 className="description-heading">Description</h1>
            <a
              href={companyWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="visit-link"
            >
              Visit <FaExternalLinkAlt className="visit-icon" />
            </a>
          </div>
          <p className="job-description">{jobDescription}</p>

          {this.renderSkills(skills)}

          <h1 className="life-at-company-heading">Life at Company</h1>
          <div className="life-at-company-container">
            <p className="life-at-company-description">
              {lifeAtCompany.description}
            </p>
            <img
              src={lifeAtCompany.imageUrl}
              alt="life at company"
              className="life-at-company-image"
            />
          </div>
        </div>

        <h1 className="similar-jobs-heading">Similar Jobs</h1>
        <ul className="similar-jobs-list">
          {similarJobs.map(job => (
            <SimilarJobItem key={job.id} jobDetails={job} />
          ))}
        </ul>
      </div>
    )
  }

  renderView = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.loading:
        return <LoaderComponent />
      case apiStatusConstants.success:
        return this.renderJobDetails()
      case apiStatusConstants.failure:
        return <FailureView onRetry={this.onRetry} />
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        <div className="job-item-details-container">{this.renderView()}</div>
      </>
    )
  }
}

export default JobItemDetails
