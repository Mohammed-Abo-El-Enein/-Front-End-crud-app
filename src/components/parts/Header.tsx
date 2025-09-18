import React from 'react'
import Btn from '../shared/button'
import RouteNames from '@/constants/RouteNames'



export default function Header() {
  return (
    <div className='w-full bg-gray-100 items-center justify-between  flex text-center h-12' 
    >Header
     <Btn text='products' href={RouteNames.PRODUCTS} />
    </div>
  )
}