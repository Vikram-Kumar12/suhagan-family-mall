import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import CollectionsSection from './components/CollectionSection'
import GallerySection from './components/GallerySection'
import AboutSection from './components/AboutSection'
import ReviewsSection from './components/ReviewSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='w-full min-h-screen bg-black'>
      <Navbar/>
      <HeroSection/>
      <CollectionsSection/>
      <GallerySection/>
      <AboutSection/>
      <ReviewsSection/>
      <ContactSection/>
      <Footer/>
    </div>
  )
}

export default App