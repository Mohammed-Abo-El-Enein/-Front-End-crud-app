import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
  } from "@/components/ui/pagination"


import {
    Table,
    TableBody,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
import Btn from "../shared/button"
import { Plus } from "lucide-react"
import { Dispatch, SetStateAction } from "react"





type Props = {
    title: string
    url: string
    tabelHeeadercells: React.ReactNode
    tabelBodyRows?: React.ReactNode
    namebtn:string
    setPageNumber : Dispatch<SetStateAction<number>>
    total : number
}

const FetchAllView = ({title, url, namebtn , tabelHeeadercells , tabelBodyRows , setPageNumber , total }: Props) => {
  const  thepages = total/10
  const  PaginationPage = []
  for (let i = 1 ; i <= thepages ; i++){
    PaginationPage.push( 
     
     <PaginationLink key={i} onClick={()=>setPageNumber(i) } >{i}</PaginationLink>
    
    )
  }
  

  
  return (
    <div>
     <section className="flex w-full justify-between items-center mt-4 px-2 ">
          <h2 className="text-2xl font-bold">{title}</h2>
          <Btn fu={<Plus/>} text={namebtn} href={url} ></Btn>
    </section>
    <section className="w-[80%] mx-auto ">
    <Table> 
      <TableHeader>
        <TableRow>
          {tabelHeeadercells}
        </TableRow>
      </TableHeader>
      <TableBody>
        {tabelBodyRows}
      </TableBody>
    </Table>     
    </section>
    <section>

    <Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious onClick={()=> {setPageNumber(1)}} />
    </PaginationItem>
    <PaginationItem>
     {PaginationPage}
     </PaginationItem>
    <PaginationItem>
      <PaginationEllipsis />
    </PaginationItem>
    <PaginationItem>
      <PaginationNext   onClick={() =>
                  // setPageNumber((prev: number) => Math.min(prev + 1, thepages))
                  setPageNumber((value) => value + 1)
                } />
    </PaginationItem>
  </PaginationContent>
</Pagination> 
    </section>
    






    
</div>

  )
}
export default FetchAllView