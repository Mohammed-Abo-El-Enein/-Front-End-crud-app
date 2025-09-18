


class RouteNames {
   static HOME = "/"
   static PRODUCTS = "/products"
   static PRODUCTS_CREATE = "/products/create"
   static SINGLE_PRODUCTS = (id : number ) => {
    return `${RouteNames.PRODUCTS}/${id}`
   }
   static PRODUCTS_EDIT =( id : number)   => {
    return `${RouteNames.PRODUCTS}/${id}/edit`
   }
   static DELETE_PRODUCT = (id : number) => {
    return `${RouteNames.PRODUCTS}/${id}/delete`
   }
   
}

export default RouteNames



