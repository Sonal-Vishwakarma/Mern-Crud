import React from 'react'
//BookName BookTitle Author SellerPrice Pulisher YearOfPublication

const Navbar = () => {
  return (
    <div className="w-full flex justify-between h-15 items-center bg-gray-200 px-5">
        <div className="w-[10%] flex items-center h-full"> 
            <h1 className='font-bold text-black'>LOGO</h1>

        </div>
        <div className="w-[50%]">
            <ul className="w-full flex gap-6 list-none items-center text-black font-medium">
                <li className="hover:bg-gray-300 cursor-pointer">Home</li>
                <li className="hover:bg-gray-300 cursor-pointer">About</li>
                <li className="hover:bg-gray-300 cursor-pointer">Contact</li>

            </ul>

        </div>
      
    </div>
  )
}

export default Navbar
