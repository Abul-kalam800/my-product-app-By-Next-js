import Navbar from "../componets/Navbar";
import OurProducts from "../componets/OurProducts";

export default async function ProductsPage() {
    const res =await fetch('http://localhost:3000/api/items')
    const data = await res.json();

    return (
      
        <div>
            <OurProducts></OurProducts>
          {
            data.map(single_product=> <p>{single_product.productname}</p>)
          }
            
            </div>
    )
}
