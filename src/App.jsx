import React from 'react'
import CalcFee from './components/CalcFee'
import ClientsSection from './components/ClientsSection'
import CountrySection from './components/CountrySection'
import Enquiry from './components/Enquiry'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Hero2 from './components/Hero2'
import MessageBox from './components/MessageBox'
import MoneyBackGurantee from './components/MoneyBackGurantee'
import NewsSection from './components/NewsSection'
import ReviewsSection from './components/ReviewsSection'
import SuccessSection from './components/SuccessSection'


const App = () => {
  return (
    <div>
     <div>
   {/* {CalcFee() */} 
   <CalcFee/>
   
    
  {/* Message Box */}
 <MessageBox/>
  {/* Header */}
   <Header/> 
 
  {/* Hero Section */}
  <Hero/>
  
  {/* Reviews Section */}
  <ReviewsSection/>

  {/* Money Back Gurantee Section */}
  <MoneyBackGurantee/>

  
  {/* Country Section */}
  <CountrySection/>

 
  {/* Success Section */}
  <SuccessSection/>
 
  {/* News Section */}
  <NewsSection/>
  
  {/* Hero Section 2 */}
  <Hero2/>
  {/* Clients Section */}
 <ClientsSection/>
  {/* Footer */}
  <Footer/>

  {/* inquiry section */}
  <Enquiry/>
 
  
</div>

    </div>
  )
    
}

export default App