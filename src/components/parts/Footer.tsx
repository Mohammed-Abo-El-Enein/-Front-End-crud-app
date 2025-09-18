

const Footer = () => {
   const year = new Date().getFullYear();
  return (
    <footer 
    className=" bg-gray-100 text-center w-full"
    >&copy; All Rights Reserved {year}</footer>
  )
}

export default Footer