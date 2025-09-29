import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import 'swiper/css/autoplay';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import Gambar2 from '../assets/Gambar2.png';
import Gambar1 from '../assets/Gambar1.png';

const slides = [
    { type: 'image', source: Gambar1, headline: "Born from Anime. Raised by the Streets", cta: "Shop The Collection" },
    { type: 'image', source: Gambar2, headline: "Otaku Spirit, Streetwear Soul", cta: "Shop The Collection" },
];

function HeroCarousel() {
    return (
        <section className="h-[70vh] w-full mb-12">
            <Swiper
                modules={[Autoplay, Pagination, EffectFade]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                loop={true}
                className="w-full h-full"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index} className="relative flex items-end p-8 md:p-16">
                        <div className="absolute inset-0 bg-black z-0">
                            {slide.type === 'video' ? (
                                <video className="w-full h-full object-cover opacity-40" autoPlay loop muted playsInline>
                                    <source src={slide.source} type="video/mp4" />
                                </video>
                            ) : (
                                <img src={slide.source} alt={slide.headline} className="w-full h-full object-cover opacity-40" />
                            )}
                        </div>
                        <div className="relative z-10 text-left">
                            <h1 className="text-5xl md:text-8xl font-heading text-white uppercase tracking-tighter">{slide.headline}</h1>
                            <Link to="/catalog" className="mt-8 bg-[#f4e60b] text-black font-bold py-3 px-8 rounded-full inline-block text-lg uppercase hover:bg-yellow-400 transition-transform transform hover:scale-105 font-body">
                                {slide.cta}
                            </Link>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}

export default HeroCarousel;

