import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import CollectionsSection from './components/CollectionSection'
import GallerySection from './components/GallerySection'
import AboutSection from './components/AboutSection'
import ReviewsSection from './components/ReviewSection'

const App = () => {
  return (
    <div className='w-full min-h-screen bg-black'>
      <Navbar/>
      <HeroSection/>
      <CollectionsSection/>
      <GallerySection/>
      <AboutSection/>
      <ReviewsSection/>
    </div>
  )
}

export default App