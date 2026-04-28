
import React from 'react'
import FmdGoodOutlinedIcon from '@mui/icons-material/FmdGoodOutlined';

export default function Card1(props) {
  return (
    <div className='bg-white p-[15px] rounded-xl w-[375px]'>
        <div>
            <img src={props.img} alt="" />
        </div>
        <div className='flex flex-col gap-3 pt-3'>
            <h1 className='text-[20px] font-medium'>{props.h1}</h1>
            <p className='text-gray-500'>{props.p}</p>
            <div className='bg-[#F9F9F9] flex justify-between items-center p-[10px] rounded-xl'>
                <div className='flex items-center gap-2'>
                    <FmdGoodOutlinedIcon sx={{color:'#009661'}}/>
                    <p className='w-[150px]'>{props.p2}</p>
                </div>
                <div>
                    <h2 className='text-[30px] font-medium text-[#009661]'>{props.h2}</h2>
                </div>
            </div>
        </div>
    </div>
  )
}
