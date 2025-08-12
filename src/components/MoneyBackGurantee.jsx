import React from 'react'

const MoneyBackGurantee = () => {
  return (
    <section className="mbg-section">
    <div className="mbg-heading">
      <h1>
        We have protected over 5,500 trademarks in the UK, EU and
        internationally.
      </h1>
      <a href="#">We offer a money back guarantee.</a>
    </div>
    <div className="mbg-content">
      <a href="#" className="mbg-links">
        <h3>Trademark Disputes</h3>
        <p>
          If somebody is using your registered trademark without your consent,
          taking early action to prevent damage to your business is essential.
        </p>
      </a>
      <a href="#" className="mbg-links">
        <h3>Trademark monitoring service</h3>
        <p>
          Our trademark name watching service will keep you informed of
          applicants attempting to register highly similar or identical
          trademarks to your own, on a national or international basis.
        </p>
        <button>
          <span>Learn more</span>
          <i className="fa-solid fa-arrow-right-long" />
        </button>
      </a>
      <a href="#" className="mbg-links">
        <h3>Search toolkit</h3>
        <p>
          Before you proceed with filing an application to register a
          trademark it is important to be aware of what you need to do to
          ensure that your application has the best chance of succeeding.
        </p>
        <button>
          <span>Learn more</span>
          <i className="fa-solid fa-arrow-right-long" />
        </button>
      </a>
    </div>
  </section>
    
  )
}

export default MoneyBackGurantee