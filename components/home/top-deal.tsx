import products from '@/mocks.json'
import Image from 'next/image'
import mobile from "@/public/assets/mobile.png"

const TopDeal = () => {
  return (
    <section className='w-[90%] mx-auto'>
        <h1 className='text-2xl font-semibold my-3'>Top Deal of the Day</h1>
        <div className='grid grid-cols-2 gap-5'>
            {
                products.slice(0, 2).map((product)=> (
                    <div className='col-span-1 flex bg-white shadow-xl rounded-md p-10' key={product.id}>

                        <div className='flex items-center justify-center w-70 h-62.5 overflow-hidden'>
                            <Image unoptimized src={mobile} width={250} height={250} alt={product.name} />
                        </div>

                        <div className='flex-1 flex flex-col gap-3'>
                            <h1 className='font-semibold text-blue-400 '>{product.name}</h1>
                            <h2 className='font-bold text-xl'>${Intl.NumberFormat().format(product.price)}</h2>
                            <p>{product.description}</p>
                            <ul>
                                {
                                    product.features.map((feature)=>(
                                        <li className='' key={feature} >{feature}</li>
                                    ))
                                }
                            </ul>
                        </div>
                    </div>
                ))
            }
        </div>

    </section>
  )
}

export default TopDeal
