import { Link } from "react-router-dom";
import astroman from '../assets/Astroman.png';
import image from '../assets/image.png';
import ServiceCard from "../components/serviceCard";
import Inrto from "./Inrto";
import Carousel from "./Carousel";
import SliderHoroscope from "../components/SliderHoroscope";
import ServiceCardHome from "../components/ServiceCardHome";


function Home() {
    return (
        <>
            {/* Hero Section */}

            <Carousel />

            {/* Service Card Section */}

            <ServiceCard />

            {/* scroll   */}
            <SliderHoroscope />

            {/* Service HomePage */}
            <ServiceCardHome />

            {/* About Me Section */}

            <Inrto />

        </>
    );
}

export default Home;