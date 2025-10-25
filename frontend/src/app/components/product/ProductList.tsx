import ProductBox from "./ProductBox";

import { PropProduct,PropsTypeProduct } from "@/Params";


export default function ProductList({product}:PropsTypeProduct)
{
    return(
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4">
            {
                product.length>0 && product.map(
                    (product)=><ProductBox product={product} key={product.id}/>
                )

            }
        </div>
    )
}