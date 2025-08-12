import React from 'react'

const ReviewsSection = () => {
  return (
      <section className="review-section">
    <a href="#" className="overview">
      <p className="overview-heading">EXCELLENT</p>
      <div className="stars">
        <i className="fa-solid fa-star" />
        <i className="fa-solid fa-star" />
        <i className="fa-solid fa-star" />
        <i className="fa-solid fa-star" />
        <i className="fa-solid fa-star" />
      </div>
      <div className="review-stats">
        <div className="stat-box">
          <p className="stat-value">4.93</p>
          <p className="stat-name">Average</p>
        </div>
        <div className="stat-box">
          <p className="stat-value">352</p>
          <p className="stat-name">Reviews</p>
        </div>
      </div>
      <img src="https://assets.reviews.io/img/all-global-assets/logo/reviewsio-logo.svg" alt="Reviews.io Logo" />
    </a>
    <div className="reviews-cont">
      <div className="review-card">
        <div className="reviewer">
          <p className="reviewer-name">Gautam</p>
          <div className="review-stars">
            <i className="fa-solid fa-star" />
            <i className="fa-solid fa-star" />
            <i className="fa-solid fa-star" />
            <i className="fa-solid fa-star" />
            <i className="fa-solid fa-star" />
          </div>
        </div>
        <p className="review-text">Great Service</p>
        <p className="review-date">Posted 6 days ago</p>
      </div>
      <div className="review-card">
        <div className="reviewer">
          <p className="reviewer-name">Richard</p>
          <div className="review-stars">
            <i className="fa-solid fa-star" />
            <i className="fa-solid fa-star" />
            <i className="fa-solid fa-star" />
            <i className="fa-solid fa-star" />
            <i className="fa-solid fa-star" />
          </div>
        </div>
        <p className="review-text">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Numquam
          fugiat fuga nisi.
        </p>
        <p className="review-date">Posted 1 month ago</p>
      </div>
    </div>
  </section>

    
  )
}

export default ReviewsSection