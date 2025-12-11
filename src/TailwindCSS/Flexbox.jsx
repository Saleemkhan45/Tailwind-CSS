import React from 'react'

const Flexbox = () => {
  return (
    <div className='flex justify-between p-6 bg-gray-600'>
        <div className='text-xl'>Logo </div>
            <div className='flex gap-4  font-semibold text-2xl text-white'>
                <p>Home</p>
                <p>About</p>
                <p>Contact</p>
            </div>
       
    </div>
  )
}

export default Flexbox