import React from 'react'

const NewsSection = () => {
  return (
   <section className="news-section">
    <h1 className="news-heading">Latest news &amp; trademark tips</h1>
    <div className="tips-cont">
      <a href="#" className="tips">
        <p className="news-question">
          Are logos intellectual property?
        </p>
        <small className="cat-date">
          Uncategorised / June 2024
        </small>
      </a>
      <a href="#" className="tips">
        <p className="news-question">
          Someone is using my trade mark. Why is this a problem?
        </p>
        <small className="cat-date">
          News / May 2024
        </small>
      </a>
      <a href="#" className="tips">
        <p className="news-question">
          Beware of trade mark renewal scams: How to spot one?
        </p>
        <small className="cat-date">
          News / May 2024
        </small>
      </a>
    </div>
  </section>
  )
}

export default NewsSection