import React from 'react'

const AutoFit = () => {
  return (
    <div className='grid gap-4 grid-cols-[repeat(auto-fit,minmax(200px,1fr))]'>
        <div className='p-4 bg-gray-700'>Card 1</div>
        <div className='p-4 bg-gray-700'>Card 2</div>
        <div className='p-4 bg-gray-700'>Card 3</div>
    </div>
  )
}

export default AutoFit