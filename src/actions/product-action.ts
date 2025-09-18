'use server'

import API_URL from "@/constants/apis"



export interface productType {
    id : number
    title : string
    category: string
    price : number
}
export interface productresponseType {
  products  :productType[] 
  total: number
  skip: number
  limit: number
}

export async function getAllProducts({pageNumber , limit = 10}:
    {pageNumber:number ,limit?: number }): Promise<productresponseType>{
    const  skipValue = (pageNumber * limit) - limit
    const response = await fetch(`${API_URL.BASE}/products?limit=${limit}&skip=${skipValue}`)
    const data = response.json()
    return data
}


// export async function getAllProducts(): Promise<productresponseType>{
//     const response = await fetch('http://localhost:8000/api/product')
//     const data = response.json()
//     return data
// }