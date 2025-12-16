import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Link } from 'react-router-dom';

function shuffleArray(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

export default function Carousel({ movies  }) {
  const randomMovies = shuffleArray(movies); // نسخة عشوائية لكل كاروسيل

  return (
    <Swiper
      slidesPerView={6}
      spaceBetween={20}
      freeMode={true}
      grabCursor={true}
      className='swiper'
    >
      {randomMovies.map((movie, index) => (
        <SwiperSlide key={index}>
         <Link to={`/trailer/${movie.id}`} >
            <img className='caro' src={movie.image} alt={movie.name} />
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
