
import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next';
import Button from '@mui/material/Button';

import i1 from "../assets/NOVO.png"

export default function Header() {
  const { t, i18n } = useTranslation();

  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
    localStorage.setItem("i18nextLng", lang);
  }
  return (
    <>
      <div className='bg-white py-2'>
        <div className='max-w-[1235px] mx-auto flex justify-between items-center'>
          <div className='flex items-center gap-10'>
            <img src={i1} alt="" />
            <select value={i18n.language} onChange={(e) => TranslateClick(e.target.value)} className='p-[5px] md:p-[10px] rounded-2xl outline-none text-xs md:text-base'>
              <option value="ru">Русский</option>
              <option value="en">English</option>
            </select>
            <Link to="/">Главная</Link>
            <Link to="/Contact">Поиск авто</Link>
            <Link to="/About">Продавец</Link>
          </div>
          <div className='flex items-center gap-5'>
            <Button sx={{ color: '#009661' }} variant="text">Мой профиль</Button>
            <Button sx={{ color: '#009661', bgcolor: '#4689660F' }} variant="contained">Стать продавцем</Button>
          </div>
        </div>
      </div>
    </>
  )
}
