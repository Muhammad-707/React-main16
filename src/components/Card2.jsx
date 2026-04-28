
import React from 'react'
import FmdGoodOutlinedIcon from '@mui/icons-material/FmdGoodOutlined';

export default function Card2(props) {
  return (
    <div className='bg-white rounded-xl w-[290px]'>
        <div>
            <img className='rounded-t-xl' src={props.img} alt="" />
        </div>
        <div className='flex flex-col gap-3 p-[10px]'>
            <h1 className='text-[20px] font-medium'>{props.h1}</h1>
            <div className='flex justify-between items-center'>
                <div className='flex items-center gap-2'>
                    <FmdGoodOutlinedIcon sx={{color:'#009661'}}/>
                    <p className='text-gray-400'>{props.p}</p>
                </div>
                <div>
                    <h2 className='text-[30px] font-medium text-[#009661]'>{props.h2}</h2>
                </div>
            </div>
        </div>
    </div>
  )
}
