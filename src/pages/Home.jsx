import React from 'react'
import HeroSection from '../components/home/HeroSection'
import Signup from './Signup'
import CoursesSection from '../components/home/CoursesSection'
import WhyTechRoot from '../components/home/WhyTechRoot'
import HowItWorks from '../components/home/HowItWorks'
import Testimonials from '../components/home/Testimonials'
import FinalCTA from '../components/home/FinalCTA'
import LoginForm from '../components/auth/LoginForm'
import Login from './Login'
import ProfileCard from '../components/profile/ProfileCard'
import CourseDetails from './CourseDetails'

const Home = () => {
  return (
    <>
    <HeroSection />
    <CoursesSection />
    <WhyTechRoot />
    <HowItWorks />
    <Testimonials />
    <FinalCTA />
    </>
  )
}

export default Home