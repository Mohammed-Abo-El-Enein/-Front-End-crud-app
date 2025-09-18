
import { Button } from '../ui/button'
import Link from 'next/link'


type Props = {
    href: string
    text: string
    fu?:React.ReactNode
}

export default function Btn({fu,href , text}: Props) {
  return (
    <div>
         <Button variant="default"><Link href={href} >
         <div className='flex items-center justify-center gap-1' >{fu}{text}</div></Link> </Button>
    </div>
  )
}



