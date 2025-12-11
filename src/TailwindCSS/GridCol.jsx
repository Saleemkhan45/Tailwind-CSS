import React from 'react'

const GridCol = () => {
  return (
    <div className='grid grid-cols-2 gap-4 '>
      <div className='bg-red-500 p-4'>1</div>
      <div className='bg-blue-500 p-4'>2</div>
      <div className='bg-green-500 p-4'>3</div>
    </div>
  )
}

export default GridCol