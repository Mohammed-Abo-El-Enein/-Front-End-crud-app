
export default async function singelProduct({params}: {params:Promise<{ id : string }>}) {
    const {id} = await params
   
  return (
    <div>page {id}</div>
  )
}