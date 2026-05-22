import HeroSection from '@/components/home/hero-section'
import HotTrendingSection from '@/components/home/hot-trending'
import PopularCategory from '@/components/home/popular-category'
import TopDeal from '@/components/home/top-deal'
import React from 'react'

const HomePage = () => {
  return (
    <>
        <HeroSection />
        <HotTrendingSection />
        <PopularCategory />
        <TopDeal />
    </>
  )
}

export default HomePage
