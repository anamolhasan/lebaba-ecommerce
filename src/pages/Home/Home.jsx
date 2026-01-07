import React from 'react'
import Banner from './Banner'
import Categories from './Categories'
import DealsSection from './DealsSection'
import Features from './Features'
import Trends from './Trends'
import TrendingProducts from './TrendingProducts'
import Blogs from '../blogs/Blogs'

const Home = () => {
  return (
    <>
    <Banner />
    <Categories />
    <Trends />
    <TrendingProducts />
    <DealsSection />
    <Features />
    <Blogs />
    </>
  )
}

export default Home