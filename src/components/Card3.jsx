
import React from 'react'
import FmdGoodOutlinedIcon from '@mui/icons-material/FmdGoodOutlined';

export default function Card3(props) {
  return (
    <div className='bg-white p-[15px] rounded-xl w-[390px]'>
        <div>
            <img className='w-[360px] h-[204px]' src={props.img} alt="" />
        </div>
        <div className='flex flex-col gap-3'>
            <p className='text-gray-400'>Закрытые грузопассажирские автомобили</p>
            <h1 className='text-[20px] font-medium'>{props.h1}</h1>
            <div className='flex items-center gap-3'>
                <p className='bg-[#8B959E0D] py-1 px-2 rounded-md'>2015</p>
                <p className='bg-[#8B959E0D] py-1 px-2 rounded-md'>2 000 kg</p>
                <p className='bg-[#8B959E0D] py-1 px-2 rounded-md'>490 574 km</p>
            </div>
            <hr className='border border-gray-300'/>
            <div className='flex justify-between items-center'>
                <div className='flex items-center gap-2'>
                    <FmdGoodOutlinedIcon sx={{color:'#009661'}}/>
                    <p className='w-[150px] text-gray-400'>Garage van Nierop Netherlands</p>
                </div>
                <div>
                    <h2 className='text-[30px] font-medium'>{props.h2}</h2>
                </div>
            </div>
        </div>
    </div>
  )
}
