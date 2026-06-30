import { useState, useEffect } from "react";
import C1 from "../assets/image/C1.png";
import C2 from "../assets/image/C2.png";
import C3F from "../assets/image/C3F.png";
import C4F from "../assets/image/C4F.png";
import image from '../assets/image.png';
const images = [
    image,
    C1,
    C2,
    C3F,
    C4F,
];

export default function Carousel() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 2000);

        return () => clearInterval(interval);
    }, [isPaused]);

    return (
        <div
            className="relative m-6 h-[500px] overflow-hidden rounded-2xl shadow-lg"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            {images.map((image, index) => (
                <img
                    key={index}
                    src={image}
                    alt={`Carousel Image ${index + 1}`}
                    className={`w-full h-full object-cover rounded-2xl absolute transition-opacity duration-1000 ease-in-out ${index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                        }`}
                />
            ))}
            <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>
        </div>
    );
}