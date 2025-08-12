import React from 'react'

const CalcFee = () => {
  return (
  <div className="calc-fee">
    <div className="calc-btn">
      <i className="fa-solid fa-calculator" />
      <p>Calculate Fees</p>
    </div>
    <div className="calc-fee-form-cont">
      <form action>
        <div className="form-group">
          <label htmlFor="location">Location</label>
          <select name id="location">
            <option value>Select</option>
            <option value>UK</option>
            <option value>EU</option>
            <option value>Both</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="classes">Number of Classes</label>
          <input type="number" />
        </div>
      </form>
    </div>
  </div>
  )
}

export default CalcFee