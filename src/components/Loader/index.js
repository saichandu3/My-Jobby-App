import Loader from 'react-loader-spinner'
import './index.css'

const LoaderComponent = () => (
  <div className="loader-container" data-testid="loader">
    <Loader type="TailSpin" color="#4f46e5" height={50} width={50} />
  </div>
)

export default LoaderComponent
