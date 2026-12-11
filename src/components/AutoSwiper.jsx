import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function AutoSwiper({ children, delay = 2500 }) {
  const ref = useRef(null);
  let items = React.Children.toArray(children);
  const base = items;
  while (items.length > 0 && items.length < 14) {
    items = items.concat(base);
  }

  return (
    <div className="aswrap">
      <button
        type="button"
        className="anav prev"
        aria-label="Previous"
        onClick={() => ref.current && ref.current.slidePrev(600)}
      >
        ‹
      </button>
      <button
        type="button"
        className="anav next"
        aria-label="Next"
        onClick={() => ref.current && ref.current.slideNext(600)}
      >
        ›
      </button>
      <Swiper
        className="aswiper"
        modules={[Autoplay]}
        onSwiper={(s) => (ref.current = s)}
        slidesPerView="auto"
        spaceBetween={14}
        loop
        loopAdditionalSlides={6}
        speed={800}
        autoplay={{
          delay,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        grabCursor
      >
        {items.map((it, i) => (
          <SwiperSlide className="aslide" key={i}>
            {it}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
