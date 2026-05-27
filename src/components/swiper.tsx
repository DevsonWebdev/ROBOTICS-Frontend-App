import { Swiper } from "swiper/react";
import "swiper/swiper-bundle.css";
import { Pagination } from "swiper/modules";

type SwiperUiProps = {
  slides: number | "auto";
  space: number;
  children: React.ReactNode;
};

function SwiperUi(props: SwiperUiProps) {
  const { slides, space, children } = props;

  const breakpoints = {
    320: {
      slidesPerView: 1,
      spaceBetween: 2,
    },
    720: {
      slidesPerView: 2,
      spaceBetween: 10,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
  };
  return (
    <Swiper
      slidesPerView={slides}
      spaceBetween={space}
      breakpoints={breakpoints}
      pagination={{
        clickable: true,
      }}
      modules={[Pagination]}
      className="mySwiper w-full py-5"
    >
      {children}
    </Swiper>
  );
}

export default SwiperUi;
