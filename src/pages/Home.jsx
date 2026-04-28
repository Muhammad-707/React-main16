import React from "react";
import Button from "@mui/material/Button";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import NativeSelect from "@mui/material/NativeSelect";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import Card1 from "../components/Card1";
import Card2 from "../components/Card2";

import i1 from "../assets/Rectangle 58.png";
import i2 from "../assets/Rectangle 58 (1).png";
import i3 from "../assets/Rectangle 58 (2).png";
import i4 from "../assets/Rectangle 58 (3).png";
import i5 from "../assets/Rectangle 58 (4).png";
import i6 from "../assets/Rectangle 58 (5).png";
import i7 from "../assets/Rectangle 58 (6).png";
import i8 from "../assets/Rectangle 58 (7).png";
import i9 from "../assets/logo 1.png";
import i10 from "../assets/Group 71.png";
import i11 from "../assets/image 8.png";
import i12 from "../assets/image 9.png";

export default function Home() {
  return (
    <>
      <div className="bg-[#F9F9F9] py-10">
        <div className="max-w-[1235px] mx-auto">

          <div className="flex justify-between">
            <div className="w-[810px] flex flex-col gap-5">

              <div className="bg-white flex items-center gap-5 p-[15px] rounded-xl">
                <Button sx={{ backgroundColor: "#009661" }} variant="contained">
                  Транспорт
                </Button>
                <p>Сельськое хозяйство</p>
                <p>Строительство</p>
                <p>Погрузочное оборудованиее</p>
              </div>

              <div className="bg-white p-[15px] rounded-xl flex flex-col gap-10">

                <div className="flex gap-5">
                  <FormControl fullWidth>
                    <InputLabel>Категория</InputLabel>
                    <NativeSelect>
                      <option>Грузовики</option>
                    </NativeSelect>
                  </FormControl>

                  <FormControl fullWidth>
                    <InputLabel>Страна</InputLabel>
                    <NativeSelect>
                      <option>Франция; Италия</option>
                    </NativeSelect>
                  </FormControl>
                </div>

                <div className="flex gap-5">
                  <FormControl fullWidth>
                    <InputLabel>Марка</InputLabel>
                    <NativeSelect>
                      <option>Renault</option>
                    </NativeSelect>
                  </FormControl>

                  <FormControl fullWidth>
                    <InputLabel>Модель</InputLabel>
                    <NativeSelect>
                      <option>Premium 420HP</option>
                    </NativeSelect>
                  </FormControl>
                </div>

                <div className="flex gap-5">
                  <FormControl fullWidth>
                    <InputLabel>Год (начиная с)</InputLabel>
                    <NativeSelect>
                      <option>2011</option>
                    </NativeSelect>
                  </FormControl>

                  <FormControl fullWidth>
                    <InputLabel>Kangoo Z.E.</InputLabel>
                    <NativeSelect>
                      <option>Dokker van</option>
                    </NativeSelect>
                  </FormControl>
                </div>

                <div className="flex gap-5">
                  <FormControl fullWidth>
                    <InputLabel>Пробег до (km)</InputLabel>
                    <NativeSelect>
                      <option>210000</option>
                    </NativeSelect>
                  </FormControl>

                  <FormControl fullWidth>
                    <InputLabel>Вес до (kg)</InputLabel>
                    <NativeSelect>
                      <option>8000</option>
                    </NativeSelect>
                  </FormControl>
                </div>

              </div>
            </div>

            <Card1
              img={i1}
              h1="Opel COMBO Airco Elct Ramen Stuurbediening"
              p="Закрытые грузопассажирские автомобили"
              p2="Garage van Nierop Netherlands"
              h2="1 500€"
            />

          </div>

          <div className="mt-20 mb-20">
            <h1 className="text-[45px]">Топ объявления</h1>

            <div className="flex flex-wrap gap-5 mt-5">
              <Card2 img={i1} h1="Opel COMBO Airco..." p="Netherlands" h2="1 500€" />
              <Card2 img={i2} h1="Lider 2020 MODEL..." p="Turkey" h2="11 000€" />
              <Card2 img={i3} h1="Lider Box type..." p="Turkey" h2="12 500€" />
              <Card2 img={i4} h1="Lider 5 axle..." p="Turkey" h2="58 000€" />
              <Card2 img={i5} h1="Ford Transit..." p="Netherlands" h2="58 600€" />
              <Card2 img={i6} h1="Scania 124..." p="Turkey" h2="12 350€" />
              <Card2 img={i7} h1="Mercedes-Benz VITO..." p="Netherlands" h2="4 500€" />
              <Card2 img={i8} h1="Mercedes-Benz 313..." p="Turkey" h2="3 950€" />
            </div>

            <div className="flex justify-center mt-5">
              <Button sx={{ backgroundColor: "#009661", color: "white" }} variant="contained">
                Больше объявлений
              </Button>
            </div>

          </div>
        </div>
      </div>


      <div className="bg-white py-15">
        <div className="max-w-[1235px] mx-auto flex justify-between">

          <div className="flex flex-col gap-5">
            <h1 className="text-[45px]">Наши продавцы</h1>
            <p className="text-gray-400 w-[330px]">
              Мы работаем только с лучшимы игроками на рынке.
            </p>

            <Button
              className="w-fit"
              sx={{ backgroundColor: "#009661", color: "white" }}
              variant="contained"
            >
              Показать всех
            </Button>
          </div>

          <div className="flex flex-wrap gap-15 p-[20px] w-[700px] items-center justify-center border-5 border-gray-300">
            <img src={i9} />
            <img src={i10} />
            <img src={i11} />
            <img src={i12} />
          </div>

        </div>
      </div>


      <div className="bg-[#F9F9F9] py-20">
        <div className="max-w-[1235px] mx-auto">

          <h1 className="text-[45px] mb-10">
            Недавно просмотренные
          </h1>

          <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={30}
            slidesPerView={4}
            breakpoints={{
              320: { slidesPerView: 1.2 },
              640: { slidesPerView: 2 },
              900: { slidesPerView: 3 },
              1200: { slidesPerView: 4 }
            }}
          >

            <SwiperSlide><Card2 img={i1} h1="Opel COMBO..." p="Netherlands" h2="1 500€" /></SwiperSlide>
            <SwiperSlide><Card2 img={i2} h1="Lider 2020..." p="Turkey" h2="11 000€" /></SwiperSlide>
            <SwiperSlide><Card2 img={i3} h1="Lider Box..." p="Turkey" h2="12 500€" /></SwiperSlide>
            <SwiperSlide><Card2 img={i4} h1="Lider 5 axle..." p="Turkey" h2="58 000€" /></SwiperSlide>
            <SwiperSlide><Card2 img={i5} h1="Ford Transit..." p="Netherlands" h2="58 600€" /></SwiperSlide>
            <SwiperSlide><Card2 img={i6} h1="Scania 124..." p="Turkey" h2="12 350€" /></SwiperSlide>
            <SwiperSlide><Card2 img={i7} h1="Mercedes-Benz VITO..." p="Netherlands" h2="4 500€" /></SwiperSlide>
            <SwiperSlide><Card2 img={i8} h1="Mercedes-Benz 313..." p="Turkey" h2="3 950€" /></SwiperSlide>

          </Swiper>

        </div>
      </div>

    </>
  );
}