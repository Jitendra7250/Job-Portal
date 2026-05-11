import './Card.css'

const Card = ({
  company,
  datePosted,
  post,
  tag1,
  tag2,
  brandLogo,
  pay,
  location,
}) => {
  return (
    <div className="card">
      <div className="top">
        <img src={brandLogo} alt={company} className="logo" />

        <p>{datePosted}</p>
      </div>

      <h2>{company}</h2>

      <h3>{post}</h3>

      <div className="tags">
        <span>{tag1}</span>
        <span>{tag2}</span>
      </div>

      <p className="salary">{pay}</p>

      <p className="location">{location}</p>

      <button>Apply Now</button>
    </div>
  )
}

export default Card