import Slider from '@mui/material/Slider';
import React, { useState } from 'react'
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import Card3 from "../components/Card3"

import i1 from "../assets/Rectangle 58.png"
import i2 from "../assets/Rectangle 112.png"
import i3 from "../assets/Rectangle 112 (1).png"
import i4 from "../assets/Rectangle 112 (2).png"
import i5 from "../assets/Rectangle 112 (3).png"
import i6 from "../assets/Rectangle 112 (4).png"

export default function Contact() {
  const [value, setValue] = useState([0, 70]);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <>
      <div className='bg-[#F9F9F9]'>
        <div className='max-w-[1235px] mx-auto flex justify-between py-12 gap-20'>
          <div className='bg-white p-[20px] rounded-xl w-[290px] flex flex-col gap-3'>
            <h1 className='text-[18px] font-medium'>- Цена, €</h1>
            <div className='flex items-center'>
              <div className='flex items-center gap-3 border border-gray-400 p-[5px_20px]'>
                <p className='text-gray-400'>От</p>
                <p className='text-[#009661]'>1200</p>
              </div>
              <div className='flex items-center gap-3 border border-gray-400 p-[5px_20px]'>
                <p className='text-gray-400'>До</p>
                <p className='text-[#009661]'>152444</p>
              </div>
            </div>
            <Slider
              sx={{
                color: '#00a067', '& .MuiSlider-thumb': {
                  width: 12,
                  height: 12,
                },
                '& .MuiSlider-rail': {
                  opacity: 0.2,
                  backgroundColor: '#bfbfbf',
                },
              }}
              value={value}
              onChange={handleChange}
              valueLabelDisplay="auto"
            />
            <hr className='border border-gray-300' />
            <h1 className='text-[18px] font-medium'>- Тип транспорта</h1>
            <FormControl fullWidth>
              <InputLabel>Грузовики</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                label="Age"
                onChange={handleChange}
              >
                <MenuItem>Грузовики</MenuItem>
                <MenuItem>Грузовики</MenuItem>
                <MenuItem>Грузовики</MenuItem>
              </Select>
            </FormControl>
            <hr className='border border-gray-300' />
            <h1 className='text-[18px] font-medium'>- Производитель</h1>
            <div>
              <div className='flex items-center gap-1'>
                <Checkbox sx={{ color: '#009661', '&.Mui-checked': { color: '#009661', }, }} defaultChecked />
                <p>Volkswagen</p>
              </div>
              <div className='flex items-center gap-1'>
                <Checkbox sx={{ color: '#009661', '&.Mui-checked': { color: '#009661', }, }} defaultChecked />
                <p>Man</p>
              </div>
              <div className='flex items-center gap-1'>
                <Checkbox sx={{ color: '#009661', '&.Mui-checked': { color: '#009661', }, }} defaultChecked />
                <p>Mercedes benz </p>
              </div>
              <div className='flex items-center gap-1'>
                <Checkbox sx={{ color: '#009661', '&.Mui-checked': { color: '#009661', }, }} defaultChecked />
                <p>Scania</p>
              </div>
              <div className='flex items-center gap-1'>
                <Checkbox sx={{ color: '#009661', '&.Mui-checked': { color: '#009661', }, }} defaultChecked />
                <p>Volvo</p>
              </div>
              <div className='flex items-center gap-1'>
                <Checkbox sx={{ color: '#009661', '&.Mui-checked': { color: '#009661', }, }} defaultChecked />
                <p>Iveco</p>
              </div>
              <div className='flex items-center gap-1'>
                <Checkbox sx={{ color: '#009661', '&.Mui-checked': { color: '#009661', }, }} defaultChecked />
                <p>Van Hool</p>
              </div>
            </div>
            <h1 className='text-[18px] font-medium'>- Страна местонахождения</h1>
            <FormControl fullWidth>
              <InputLabel>Франция; Италия </InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                label="Age"
                onChange={handleChange}
              >
                <MenuItem>Франция; Италия </MenuItem>
                <MenuItem>Франция; Италия </MenuItem>
                <MenuItem>Франция; Италия </MenuItem>
              </Select>
            </FormControl>
            <hr className='border border-gray-300' />
            <h1 className='text-[18px] font-medium'>- Коробка передач</h1>
            <div>
              <div className='flex items-center gap-1'>
                <Checkbox sx={{ color: '#009661', '&.Mui-checked': { color: '#009661', }, }} defaultChecked />
                <p>Коробка автомат</p>
              </div>
              <div className='flex items-center gap-1'>
                <Checkbox sx={{ color: '#009661', '&.Mui-checked': { color: '#009661', }, }} defaultChecked />
                <p>Механика</p>
              </div>
            </div>
            <hr className='border border-gray-300' />
            <h1 className='text-[18px] font-medium'>- Тип объявления</h1>
            <div>
              <div className='flex items-center gap-1'>
                <Checkbox sx={{ color: '#009661', '&.Mui-checked': { color: '#009661', }, }} defaultChecked />
                <p>Продажа</p>
              </div>
              <div className='flex items-center gap-1'>
                <Checkbox sx={{ color: '#009661', '&.Mui-checked': { color: '#009661', }, }} defaultChecked />
                <p>Аукцион</p>
              </div>
              <div className='flex items-center gap-1'>
                <Checkbox sx={{ color: '#009661', '&.Mui-checked': { color: '#009661', }, }} defaultChecked />
                <p>По запросу</p>
              </div>
              <div className='flex items-center gap-1'>
                <Checkbox sx={{ color: '#009661', '&.Mui-checked': { color: '#009661', }, }} defaultChecked />
                <p>Лизинг</p>
              </div>
              <div className='flex items-center gap-1'>
                <Checkbox sx={{ color: '#009661', '&.Mui-checked': { color: '#009661', }, }} defaultChecked />
                <p>Сдется в аренду</p>
              </div>
            </div>
            <div className='flex justify-center'>
              <Button className='w-fit' sx={{ backgroundColor: '#009661', color: 'white' }} variant="contained">применить</Button>
            </div>
          </div>

          <div className='flex flex-col gap-5'>
            <div className='flex items-center gap-10'>
              <div className='flex items-center gap-5'>
                <p>Цена</p>
                <p className='text-[#009661] bg-[#6C9F831A] px-2 py-1 rounded-md'>от 1200 до 152444 x</p>
              </div>
              <div className='flex items-center gap-5'>
                <p>Тип транспорта</p>
                <p className='text-[#009661] bg-[#6C9F831A] px-2 py-1 rounded-md'>Грузовики x</p>
              </div>
              <p className='bg-black text-white px-2 py-1 rounded-md'>Очистить всё </p>
            </div>
            <div className='flex flex-wrap gap-10'>
              <Card3 img={i1} h1="Opel COMBO Airco Elct Ramen Stuurbediening" h2="1 500€"/> 
              <Card3 img={i2} h1="Mercedes-Benz V 250 d lang Avantgarde Edition 360° Stdhzg...." h2="54 300€"/> 
              <Card3 img={i3} h1="Cobus Mercedes Benz 2700 S / Airport / Flughafenbus...." h2="43 580€"/> 
              <Card3 img={i4} h1="Setra 317 UL-GT/Klima/6 Gang/65 Sitz/Tüv:12.2020/Euro3" h2="13 900€"/> 
              <Card3 img={i5} h1="Nissan Eco T 100 Paardenvervoer / BJ: 1995 ledig gewicht" h2="3 100€"/> 
              <Card3 img={i6} h1="Renault Mascott 130.35 DC 363 / open laadbak 130" h2="4 850€"/> 
            </div>
            <div className='flex justify-center'>
              <Button className='w-fit' sx={{ backgroundColor: '#009661', color: 'white' }} variant="contained">Загрузить ещё</Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
