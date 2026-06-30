import React from 'react'
import { Link } from 'react-router-dom'

const Inrto = () => {
    return (
        <section className="my-12 max-w-3xl mx-auto bg-[#5C4033] rounded-3xl shadow-lg p-10 text-center border-[#5C4033] border-t-2 pt-5">

            <h2 className="text-4xl font-bold mb-4 text-[#F5E5B1]">
                Welcome to Our Astrology Web App
            </h2>

            <p className="text-[#F5E5B1] mb-6 text-lg leading-relaxed">
                Welcome to our astrology web application where you can explore the
                mysteries of the universe and understand your life journey. This
                platform offers insights based on zodiac signs, birth charts,
                planetary positions, and tarot guidance to help you discover
                opportunities, overcome challenges, and make better life decisions.
            </p>

            <Link
                to="/about"
                className="inline-block bg-[#F5E5B1] text-[#5C4033] px-6 py-3 rounded-md font-medium 
                           hover:scale-105 hover:opacity-90 transition transform duration-300"
            >
                Learn More About Us 👆
            </Link>

        </section>
    )
}

export default Inrto