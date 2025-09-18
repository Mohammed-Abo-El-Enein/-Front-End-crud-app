'use client'
import { getAllProducts, productType,  } from "@/actions/product-action"
import FetchAllView from "@/components/layout/fechAllProducts"
// import Btn from "@/components/shared/button"
import { TableCell, TableHead, TableRow } from "@/components/ui/table"
import RouteNames from "@/constants/RouteNames"
import { Edit, Eye, Trash2 } from "lucide-react"
import Link from "next/link"
import { useEffect, useState, } from "react"

 const tableHeader = ["Name", "Price", "Category" , "Action"]
 
 


 const ProductsView = () => {
   const [PageNumber , setaPageNumber] = useState<number>(1)
   const [products , setproducts] = useState<productType[]>([])
   const [total , setaTotal] = useState<number>(0)
  useEffect(() => {
    getAllProducts({pageNumber :PageNumber})
    .then(data => {
      setproducts(data.products) 
      setaTotal(data.total)
    })
  },[PageNumber])
  return (
     <div>
          <FetchAllView
          setPageNumber={setaPageNumber}
          total={total}
          
                title="Products list"
                url={RouteNames.PRODUCTS_CREATE}
                namebtn="Add New"
                tabelHeeadercells={<>
                 {tableHeader.map((header)=>
                    <TableHead key={header} className="w-[150px]  last:text-center  ">{header}</TableHead>
                    
                ) }
                  
                
                </>}
               tabelBodyRows={<>
                {products.map((body)=>  <TableRow key={body.id}>
                <TableCell className="font-medium">{body.title}</TableCell>
                <TableCell>{body.price}</TableCell>
                <TableCell>{body.category}</TableCell>
                <TableCell className="text-right justify-center flex gap-4"> 
                  <div>
                    <Link href={RouteNames.SINGLE_PRODUCTS(body.id)} > <Eye/>  </Link>
                  </div>
                  <div>
                    <Link href={RouteNames.PRODUCTS_EDIT(body.id)} > <Edit/>   </Link>
                  </div>
                  <div>
                    <Link href={RouteNames.DELETE_PRODUCT(body.id)}> <Trash2/>   </Link>
                  </div>
            
                </TableCell>
                </TableRow>
                 )}
               
               
               
               
               
               
               </>}
                />








     </div>

  
  )
}

export default ProductsView