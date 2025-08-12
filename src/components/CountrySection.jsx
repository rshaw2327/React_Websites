import React from 'react'

const CountrySection = () => {
  return (
     <section className="country-section">
    <div className="country-card">
      <div className="country-content">
        <h3>UK Registration</h3>
        <p>From £265</p>
        <small>excl. VAT and government fees</small>
      </div>
      <div className="country-img">
        <img src="https://www.trademarkeagle.co.uk/wp-content/uploads/2023/09/union-jack.webp" alt="Union Jack" title="Union Jack" />
      </div>
    </div>
    <div className="country-card">
      <div className="country-content">
        <h3>EU Registration</h3>
        <p>From £549</p>
        <small>excl. VAT and government fees</small>
      </div>
      <div className="country-img">
        <img src="https://www.trademarkeagle.co.uk/wp-content/uploads/2023/09/eu-flag.webp" alt="EU Flag" title="EU Flag" />
      </div>
    </div>
    <div className="country-card">
      <div className="country-content">
        <h3>UK &amp; EU Registration</h3>
        <p>From £999</p>
        <small>excl. VAT and government fees</small>
      </div>
      <div className="country-img">
        <img src="https://www.trademarkeagle.co.uk/wp-content/uploads/2023/09/eu-union-jack.webp" alt="UK&EU Flag" title="UK & EU Flags" />
      </div>
    </div>
    <div className="country-card">
      <div className="country-content">
        <h3>International Registration</h3>
      </div>
      <div className="country-img">
        <img src="https://www.trademarkeagle.co.uk/wp-content/uploads/2023/09/flags.webp" alt="International Flags" title="International Flags" />
      </div>
    </div>
  </section>

 
  )
}

export default CountrySection