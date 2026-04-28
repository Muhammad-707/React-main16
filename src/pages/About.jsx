
import React from 'react'
import Button from '@mui/material/Button';
import Card3 from "../components/Card3"
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined';
import ViewCompactOutlinedIcon from '@mui/icons-material/ViewCompactOutlined';
import ScheduleOutlinedIcon from '@mui/icons-material/ScheduleOutlined';

import i1 from "../assets/Rectangle 58.png"
import i2 from "../assets/Rectangle 112.png"
import i3 from "../assets/Rectangle 112 (1).png"
import i4 from "../assets/Rectangle 112 (2).png"
import i5 from "../assets/Rectangle 112 (3).png"
import i6 from "../assets/Rectangle 112 (4).png"
import i7 from "../assets/Rectangle 128.png"

export default function About() {
  return (
    <>
      <div className='bg-white py-10'>
        <div className='max-w-[1235px] mx-auto'>
          <div className='flex flex-col gap-5'>
            <h1 className='text-[45px] font-bold'>Продавец OTP Leasing</h1>
            <div className='flex items-center gap-5'>
              <Button className='w-fit' sx={{ backgroundColor: '#009661', color: 'white' }} variant="contained">написать продавцу</Button>
              <Button sx={{ color: '#009661' }} variant="text">Про компанию</Button>
            </div>
          </div>
        </div>
      </div>

      <div className='bg-[#F9F9F9] py-20'>
        <div className='max-w-[1235px] mx-auto flex justify-between gap-20'>
          <div className='bg-white w-[520px] h-[460px] p-[20px] rounded-xl flex flex-col gap-3'>
            <div className='flex items-center gap-2'>
              <AddOutlinedIcon />
              <h1 className='text-[18px] font-medium'>Цена, €</h1>
            </div>
            <hr className='border border-gray-300' />
            <div className='flex items-center gap-2'>
              <AddOutlinedIcon />
              <h1 className='text-[18px] font-medium'>Тип транспорта</h1>
            </div>
            <hr className='border border-gray-300' />
            <div className='flex items-center gap-2'>
              <AddOutlinedIcon />
              <h1 className='text-[18px] font-medium'>Производитель</h1>
            </div>
            <hr className='border border-gray-300' />
            <div className='flex items-center gap-2'>
              <AddOutlinedIcon />
              <h1 className='text-[18px] font-medium'>Страна местонахождения</h1>
            </div>
            <hr className='border border-gray-300' />
            <div className='flex items-center gap-2'>
              <AddOutlinedIcon />
              <h1 className='text-[18px] font-medium'>Коробка передач / Ход</h1>
            </div>
            <hr className='border border-gray-300' />
            <div className='flex items-center gap-2'>
              <AddOutlinedIcon />
              <h1 className='text-[18px] font-medium'>Тип объявления</h1>
            </div>
            <div className='flex justify-center'>
              <Button className='w-fit' sx={{ backgroundColor: '#009661', color: 'white' }} variant="contained">применить</Button>
            </div>
          </div>
          <div>
            <div className='flex flex-wrap gap-10'>
              <Card3 img={i1} h1="Opel COMBO Airco Elct Ramen Stuurbediening" h2="1 500€" />
              <Card3 img={i2} h1="Mercedes-Benz V 250 d lang Avantgarde Edition 360° Stdhzg...." h2="54 300€" />
              <Card3 img={i3} h1="Cobus Mercedes Benz 2700 S / Airport / Flughafenbus...." h2="43 580€" />
              <Card3 img={i4} h1="Setra 317 UL-GT/Klima/6 Gang/65 Sitz/Tüv:12.2020/Euro3" h2="13 900€" />
              <Card3 img={i5} h1="Nissan Eco T 100 Paardenvervoer / BJ: 1995 ledig gewicht" h2="3 100€" />
              <Card3 img={i6} h1="Renault Mascott 130.35 DC 363 / open laadbak 130" h2="4 850€" />
            </div>
            <div className='flex justify-center mt-10'>
              <Button className='w-fit' sx={{ backgroundColor: '#009661', color: 'white' }} variant="contained">Загрузить ещё</Button>
            </div>
          </div>
        </div>
      </div>

      <div className='bg-white py-15'>
        <div className='max-w-[1235px] mx-auto'>
          <h1 className='text-[24px] font-medium pb-5'>О компании</h1>
          <div className='flex flex-col gap-3'>
            <h2 className='text-[16px] font-medium'>Кто таки ОТП Лизинг?</h2>
            <p className='text-gray-400'>«ОТП Лізинг» – універсальна лізингова компанія, входить до складу європейської фінансової групи OTP Group, яка протягом десятиліть має надійну репутацію в усій Европі. Компанія «ОТП Лізинг» була заснована в червні 2008 року як дочірнє підприємство АТ «ОТП Банк». ОТП Лізинг – єдина лізингова компанія на українському ринку, що належить міжнародній банківській групі, акції якої котируються на Лондонській фондовій біржі. Портфель компанії на вересень 2019 року становить 8,2 млрд. грн</p>
          </div>
          <div className='flex flex-col gap-3'>
            <h2 className='text-[16px] font-medium'>Ну и еще пример текста</h2>
            <p className='text-gray-400'>Предварительные выводы неутешительны: перспективное планирование в значительной степени обусловливает важность укрепления моральных ценностей.</p>
          </div>
        </div>
      </div>

      <div style={{ backgroundImage: `url(${i7})` }} className='bg-cover bg-center py-20 '>
        <div className='max-w-[1235px] mx-auto'>
          <div className='w-[362px] bg-white p-[20px] rounded-2xl'>
            <h1 className='text-[#4AB87B] text-[24px] font-medium pb-5'>Контакты</h1>
            <div className='flex flex-col gap-4'>
              <div className='flex items-center gap-2'>
                <PlaceOutlinedIcon sx={{color:'#009661'}}/>
                <p>Київська обл., с. Петропавлівська Борщагівка,вул. Озерна 5</p>
              </div>
              <div className='flex items-center gap-2'>
                <LocalPhoneOutlinedIcon sx={{color:'#009661'}}/>
                <p>+380 (44) 500 1000</p>
              </div>
              <div className='flex items-center gap-2'>
                <ViewCompactOutlinedIcon sx={{color:'#009661'}}/>
                <p>fax@otpleasing.com.ua</p>
              </div>
              <div className='flex items-center gap-2'>
                <ScheduleOutlinedIcon sx={{color:'#009661'}}/>
                <p>пн-пт 9:00 – 18:00</p>
              </div>
              <div className='flex items-center gap-2'>
                <ScheduleOutlinedIcon sx={{color:'#009661'}}/>
                <p>сб-нд вихідний</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
