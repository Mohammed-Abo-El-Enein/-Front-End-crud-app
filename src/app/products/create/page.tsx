'use client'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import API_URL from "@/constants/apis"

import { useState } from "react"

export default  function CreateProduct(){
    const [title, setTitle] = useState<string>()
    const [price  , setPrice ] = useState <number>() 
     const [category ,setCategory] = useState<string>()
      const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault() 
     const newProduct = { title, price, category }
     const res = await fetch (API_URL.CREATE ,{
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),  
     })
     const data = await res.json()
     console.log(data)
    }   
 return (
    <div className="flex justify-center my-7">
  
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Create product</CardTitle>
        <CardDescription>
          {/* Enter your email below to login to your account */}
        </CardDescription>
        <CardAction>
          {/* <Button variant="link">Sign Up</Button> */}
        </CardAction>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                type="text"
                placeholder="Enter product title"
               value={title}
               onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="number">Price</Label>
              <Input
                id="price"
                type="number"
                placeholder="$"
                value={price} 
                onChange={(e) => setPrice(Number(e.target.value))}
                required
              />
            <div className="grid gap-2">
              <Label htmlFor="text">category</Label>
              <Input
                id="category"
                type="text"
                placeholder="Category For Product"
                value={category} onChange={(e) => setCategory(e.target.value)}
                required
              />
            </div>
           </div>
        <Button type="submit" className="w-full">
           Submit
        </Button>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        
      </CardFooter>
    </Card>
  
     
    </div>
 )
}

