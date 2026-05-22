import Image from "next/image"
import camera from "@/public/assets/camera2.png"
import bud from "@/public/assets/ear-bug.png"
import mobile from "@/public/assets/mobile.png"
import headset from "@/public/assets/headset.webp"
import chair from "@/public/assets/chair.png"

const HeroSection = () => {

    const gridItems = [
        {
            title: "Canyon Star Raider",
            desc: "Lorem ipsum dolor sit amet.",
            src: headset,
            color: "bg-orange-500"
        },
        {
            title: "Samsung Galaxy S20",
            desc: "Lorem ipsum dolor sit amet.",
            src: mobile,
            color: "bg-pink-500"
        },
        {
            title: "Galaxy buds Plus",
            desc: "Lorem ipsum dolor sit amet.",
            src: bud,
            color: "bg-emerald-500"
        },
        {
            title: "Chair Swoon Lounge",
            desc: "Lorem ipsum dolor sit amet.",
            src: chair,
            color: "bg-purple-500"
        }
    ]


  return (
    <section className="grid grid-cols-2 w-[90%] mx-auto mt-5 gap-5">

        <div className="h-100 overflow-hidden bg-cyan-600 rounded-md flex items-center gap-3 p-5">
            <div className="text-white">
                <h1 className="font-bold md:text:4xl text-2xl">Camera with Lighting Effect</h1>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing</p>
            </div>
            <Image src={camera} width={500} height={500} alt="" />
        </div>

        <div className="grid grid-cols-2 grid-rows-2 gap-3">
            {
                gridItems.map(item => (
                    <div className={`${item.color} text-white flex items-center overflow-hidden rounded-md p-5`} key={item.title}>
                        <div>
                            <h1 className="text-2xl">{item.title}</h1>
                            <p>{item.desc}</p>
                        </div>
                        <Image src={item.src} height={150} width={150} alt="'camera" />
                    </div>
                ))
            }
        </div>

    </section>
  )
}

export default HeroSection
