
import React from 'react'

import i1 from "../assets/NOVO2.png"
import i2 from "../assets/facebook-logo-button.png"
import i3 from "../assets/instagram 1.png"
import i4 from "../assets/youtube.png"

export default function Footer() {
  return (
    <>
      <div className='bg-[#212026] text-white py-14'>
        <div className='max-w-[1235px] mx-auto flex flex-col gap-20'>
          <div className='flex justify-between items-baseline'>
            <div className='flex flex-col gap-3'>
              <img className='w-fit' src={i1} alt="" />
              <p className='text-gray-500'>Маркетплейс коммерчиского транспорта и тяжелой техники</p>
            </div>
            <div className='flex flex-col gap-3'>
              <p className='text-gray-500'>Покупателю</p>
              <div className='flex gap-5'>
                <h2 className='text-[18px] font-bold'>Служба поддержки</h2>
                <h2 className='text-[18px] font-bold'>Стать правцем</h2>
              </div>
            </div>
            <div className='flex flex-col gap-2'>
              <p className='text-gray-500'>Следите за нами</p>
              <div className='flex items-center gap-3'>
                <img src={i2} alt="" />
                <img src={i3} alt="" />
                <img src={i4} alt="" />
              </div>
            </div>
          </div>
          <div className='border border-gray-500 text-center w-[100%] py-4'>
            <p className='text-gray-500'>© 2019–2020 Группа компаний «NOVO»</p>
          </div>
        </div>
      </div>
    </>
  )
}
