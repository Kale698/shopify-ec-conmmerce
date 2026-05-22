import products from "@/mocks.json"
import Image from "next/image"
import { Badge } from "../ui/badge"


const HotTrendingSection = () => {
    
  return (
    <section className='w-[90%] mx-auto mt-10'>

        <div className='flex justify-between items-center mb-3'>
            <h1 className='text-2xl font-semibold'>Hot Trending Products</h1>
            <button className="cursor-pointer flex items-center gap-3">
                <span>View All Products</span>
            </button>
        </div>

        <hr />

        <div className='flex items-center justify-center gap-5 flex-wrap'>
            {
                products.slice(0, 7).map(product => (
                    <div key={product.id} className="w-40 bg-white shadow relative">

                        <div className="overflow-hidden h-40 w-40 rounded-full flex items-center justify-center mx-auto">
                            <Image unoptimized src={product.images[0]} width={100} height={100} alt={product.name} />
                        </div>
                        <div className="p-2 flex flex-col gap-2">
                            <h1 className="text-blue-400 font-semibold">{product.name.substring(0, 20) + "..."}</h1>
                            <Badge > {product.category}</Badge>
                            <h1 className="font-bold text-xl">${Intl.NumberFormat().format(product.price)}</h1>
                            <button className="absolute top-2 left-0 bg-red-500 text-white px-5 rounded-tr-md rounded-br-md">
                                {product.discount}
                            </button>
                            <button className="py-2 w-full text-white bg-black rounded-full">Add to Cart</button>
                        </div>
                    </div>
                ))
            }
        </div>

    </section>
  )
}

export default HotTrendingSection
