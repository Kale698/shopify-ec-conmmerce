import Link from "next/link"
import { CiUser } from "react-icons/ci"
import { RiShoppingBasketLine } from "react-icons/ri"
import { CiSearch } from "react-icons/ci"
import { CiHeart } from "react-icons/ci"
import { Input } from "../ui/input"

const NavComponent = () => {

    const topLinks: string[] = ['About Us', "Order Tracking", "Contact Us", "FAQs",]

    const links: string[] = ['Home', "Shop", "Products", "Pages", "Blog", "Contact Us"]

    return (
        <nav className="px-10 pt-4 pb-2 bg-blue-900 text-white">

            {/* TOP NAVIGATION */}

            <div className="flex justify-between items-center flex-wrap mb-3">
                <p>Need help? 09037392288</p>
                <div className="flex items-center gap-3 flex-wrap">
                    {
                        topLinks.map((link) => (
                            <Link href={`${link}`} key={link}> {link} </Link>
                        ))
                    }
                </div>
            </div>

            <hr />

            {/* MIDDLE NAVIGATION */}

            <div className="flex my-5 justify-between items-center flex-wrap gap-10 ">

                <h1 className="text-4xl">Onify</h1>

                <form action="" className="bg-white flex items-center gap-3 p-2 rounded-md">
                    <Input type="search" placeholder="Search for Products..." className="outline-none border-none text-black w-[800px]" />
                    <button className="bg-cyan-500 text-white rounded-md p-3"><CiSearch /></button>
                </form>

                <div className="flex items-center gap-10">

                    <Link href={'/'} className="flex items-center gap-2">
                        <CiUser size={30}/>
                        <div>
                            <span>Login</span>
                            <h1 className="font-bold">Account</h1>
                        </div>
                    </Link>

                    <Link href={'/'} className="flex items-center gap-2">
                        <CiHeart size={30}/>
                        <div>
                            <span>Favorite</span>
                            <h1 className="font-bold">Account</h1>
                        </div>
                    </Link>

                    <Link href={'/'} className="flex items-center gap-2">
                        <RiShoppingBasketLine size={30}/>
                        <div>
                            <span>Your Cart</span>
                            <h1 className="font-bold">$0.00</h1>
                        </div>
                    </Link>


                </div>
            </div>

            <hr className="border-blue-500"/>

            {/* BOTTOM NAVGATION */}

            <div className="flex justify-between items-center flex-wrap">

                <div className="flex items-center gap-20">
                    <div className="border-t-2 border-t-cyan-500 py-4">
                        <h1 className="uppercase font-bold"> Shop by Department</h1>
                    </div>

                    <div className="flex items-center gap-10 flex-wrap">
                        {
                            links.map(link => (
                                <Link key={link} href={`'/${link}`} className="font-bold uppercase">
                                    {link}
                                </Link>
                            ))
                        }
                    </div>
                </div>

                <h1>Save $20 off your first Order</h1>

            </div>

        </nav>
    )
}

export default NavComponent
