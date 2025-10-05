import {Component} from 'react'
import Cookies from 'js-cookie'
import {FaSearch} from 'react-icons/fa'

import Header from '../Header'
import JobCard from '../JobCard'
import LoaderComponent from '../Loader'
import FailureView from '../FailureView'
import ProfileDetails from '../ProfileDetails'

import {
  employmentTypesList,
  salaryRangesList,
  apiStatusConstants,
} from '../Constants'

import './index.css'

class Jobs extends Component {
  state = {
    jobList: [],
    jobApistatus: apiStatusConstants.initial,
    searchInput: '',
    activeEmploymentTypes: [],
    activeSalaryrange: '',
  }

  componentDidMount() {
    this.getJobs()
  }

  getJobs = async () => {
    this.setState({jobApistatus: apiStatusConstants.loading})

    const {searchInput, activeEmploymentTypes, activeSalaryrange} = this.state
    const jwtToken = Cookies.get('jwt_token')

    const employmentTypesString =
      activeEmploymentTypes.length > 0 ? activeEmploymentTypes.join(',') : ''
    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentTypesString}&minimum_package=${
      activeSalaryrange || ''
    }&search=${searchInput}`

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)

    if (response.ok === true) {
      const data = await response.json()
      const fetchJobs = data.jobs.map(job => ({
        companyLogoUrl: job.company_logo_url,
        employmentType: job.employment_type,
        id: job.id,
        jobDescription: job.job_description,
        location: job.location,
        packagePerAnnum: job.package_per_annum,
        rating: job.rating,
        title: job.title,
      }))
      this.setState({
        jobList: fetchJobs,
        jobApistatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        jobApistatus: apiStatusConstants.failure,
      })
    }
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickSearchButton = () => {
    this.getJobs()
  }

  onChangeEmploymentType = event => {
    const {activeEmploymentTypes} = this.state
    const {value} = event.target

    let updateTypes
    if (activeEmploymentTypes.includes(value)) {
      updateTypes = activeEmploymentTypes.filter(type => type !== value)
    } else {
      updateTypes = [...activeEmploymentTypes, value]
    }
    this.setState({activeEmploymentTypes: updateTypes}, this.getJobs)
  }

  onChangesalaryrange = event => {
    this.setState({activeSalaryrange: event.target.value}, this.getJobs)
  }

  renderEmploymentTypeFilters = () => (
    <ul className="filters-list">
      {employmentTypesList.map(each => (
        <li className="filter-item" key={each.employmentTypeId}>
          <input
            type="checkbox"
            id={each.employmentTypeId}
            value={each.employmentTypeId}
            onChange={this.onChangeEmploymentType}
          />
          <label htmlFor={each.employmentTypeId} className="label">
            {each.label}
          </label>
        </li>
      ))}
    </ul>
  )

  renderSalaryRangeFilters = () => (
    <ul className="filters-list">
      {salaryRangesList.map(each => (
        <li className="filter-item" key={each.salaryRangeId}>
          <input
            type="radio"
            id={each.salaryRangeId}
            name="salaryRange"
            value={each.salaryRangeId}
            onChange={this.onChangesalaryrange}
          />
          <label htmlFor={each.salaryRangeId} className="label">
            {each.label}
          </label>
        </li>
      ))}
    </ul>
  )

  renderJobList = () => {
    const {jobList} = this.state

    if (jobList.length > 0) {
      return (
        <div>
          <ul className="job-list">
            {jobList.map(eachItem => (
              <JobCard key={eachItem.id} jobDetails={eachItem} />
            ))}
          </ul>
        </div>
      )
    }
    return (
      <div className="no-job-view">
        <img
          src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
          alt="no jobs"
          className="no-job-image"
        />
        <h1 className="no-jobs-heading">No Jobs Found</h1>
        <p className="no-jobs-description">
          We could not find any jobs. Try other filters.
        </p>
      </div>
    )
  }

  renderJobView = () => {
    const {jobApistatus} = this.state

    switch (jobApistatus) {
      case apiStatusConstants.loading:
        return <LoaderComponent />
      case apiStatusConstants.success:
        return this.renderJobList()
      case apiStatusConstants.failure:
        return <FailureView onRetry={this.getJobs} />
      default:
        return null
    }
  }

  render() {
    const {searchInput} = this.state

    return (
      <>
        <Header />
        <div className="jobs-route-container">
          <div className="jobs-content-container">
            <div className="filter-container">
              <ProfileDetails />
              <hr className="separator" />
              <h1 className="filter-group-heading">Type of Employment</h1>
              {this.renderEmploymentTypeFilters()}
              <hr className="separator" />
              <h1 className="filter-group-heading">Salary Range</h1>
              {this.renderSalaryRangeFilters()}
            </div>
            <div className="jobs-list-search-container">
              <div className="search-input-container">
                <input
                  type="search"
                  className="search-input"
                  placeholder="Search"
                  value={searchInput}
                  onChange={this.onChangeSearchInput}
                />
                <button
                  type="button"
                  data-testid="searchButton"
                  className="search-button"
                  onClick={this.onClickSearchButton}
                >
                  <FaSearch className="search-icon" />
                </button>
              </div>
              {this.renderJobView()}
            </div>
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
