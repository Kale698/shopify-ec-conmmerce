import React from 'react'

const PopularCategory = () => {

   const categories = [
        {
            title: 'Decor & Furniture',
            quantity: 10,
            bg: "https://cdn.pixabay.com/photo/2020/09/01/12/52/living-room-5535181_640.jpg"
        },
        {
            title: 'Smart Phones',
            quantity: 21,
            bg: "https://png.pngtree.com/thumb_back/fh260/back_our/20190621/ourmid/pngtree-cool-new-mobile-phone-promotion-purple-banner-image_183067.jpg"
        },
        {
            title: 'Fashiion and Clothing',
            quantity: 8,
            bg: "https://t3.ftcdn.net/jpg/02/50/84/98/360_F_250849890_qxH2MudfMq5AFSqHrOp5oA9NqykT14Ti.jpg"
        },
        {
            title: 'Home Kitchen',
            quantity: 10,
            bg: "https://png.pngtree.com/thumb_back/fh260/background/20241127/pngtree-essential-kitchen-utensils-displayed-on-a-counter-image_16693391.jpg"
        },
        {
            title: 'Camera and Photo',
            quantity: 10,
            bg: "https://cdn.pixabay.com/video/2024/11/01/239444_tiny.jpg"
        },
        {
            title: 'Speaker and Audio',
            quantity: 0,
            bg: "https://media.istockphoto.com/id/953656678/photo/powerful-sound.jpg?s=612x612&w=0&k=20&c=rjXXOvrxyUZsPHabxiw27zRj0NOsxv7BMdtI9wlvqlE="
        },
    ]


  return (
    <section className='w-[90%] mx-auto my-10'>
        <h1 className='text-2xl font-semibold my-5'>Popular Category</h1>
        <div className='grid grid-cols-6 gap-3'>
            {
                categories.map(category => (
                    <div 
                    className='h-40 col-span-1 rounded-md overflow-hidden bg-center bg-clip-content flex flex-col justify-center p-3 relative'
                    key={category.title}
                    style={{background: `url(${category.bg})`}}
                    >
                        <div style={{position: "inherit"}} className='z-10'>
                            <h1 className='font-bold text-white text-xl'>{category.title}</h1>
                            <p className='text-white font-semibold text-xl'>({category.quantity}) products</p>
                        </div>

                        <div className='absolute top-0 left-0 w-full h-full bg-black/20'></div>

                    </div>
                ))
            }
        </div>

    </section>
  )
}

export default PopularCategory
