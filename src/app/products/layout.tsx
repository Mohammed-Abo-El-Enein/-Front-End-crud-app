import Btn from "@/components/shared/button";
import RouteNames from "@/constants/RouteNames";


const productsLayout = (
{
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className="">
        <div className="flex w-full justify-between items-center  py-2 bg-gray-200  px-6">
          <h2 className="text-2xl font-bold">products</h2>
          <Btn text="Back To Home" href={RouteNames.HOME} />
    </div>


        {children}
    </div>
  )
}
export default productsLayout