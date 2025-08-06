import React from 'react'

const Header = () => {
    
  return (
    <header className='bg-[#e8edee] h-[90px] shadow-lg'>

        <div className='max-w-[90%] mx-auto flex justify-center'>
            <div className='flex items-center h-[90px]'>
                <img src='assets/news-logo.png' className='h-[80px]'/>
            </div>
        </div>
    </header>
  )
}

export default Header