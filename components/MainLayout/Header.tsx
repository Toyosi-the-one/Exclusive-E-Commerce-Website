import { Heart, Search, ShoppingCart } from "lucide-react";
import Link from "next/link";

const Header = () => {
  return (
    <header>
      <div className="bg-black py-3">
        <div className="flex justify-between items-center text-[#FAFAFA] max-w-300 mx-auto">
          <div className="w-16"></div>
          <div className="flex text-sm gap-1 items-center justify-center">
            <p className="font-normal">
              Summer Sale For All Swim Suits And Free Express Delivery - OFF
              50%!
            </p>
            <Link href="/" className="outline-none">
              <span className="font-semibold underline">Shop Now</span>
            </Link>
          </div>
          <div className="w-16">
            <select
              className="text-sm outline-none background-none border-none "
              name="language"
              id="language"
            >
              <option value="English" className="text-black p-1">
                English
              </option>
              <option value="Spanish" className="text-black p-1">
                Spanish
              </option>
              <option value="French" className="text-black p-1 ">
                French
              </option>
            </select>
          </div>
        </div>
      </div>
      <nav className="border-b-[0.5] border-black/30">
        <div className="flex justify-between items-center gap-6 pb-4 pt-10 max-w-300 mx-auto">
          <h1 className="text-2xl font-bold font-heading ">Exclusive</h1>

          <ul className="flex gap-12 leading-6">
            <li className="border-b">
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/sign-up">Sign Up</Link>
            </li>
          </ul>
          <div className="flex gap-4">
            <div className="flex items-center bg-[#F5F5F5] rounded-sm pr-3 w-60">
              <input
                type="text"
                placeholder="What are you looking for?"
                className="py-2 pl-5 text-xs flex-1 outline-none"
              />
              <Search size={24} />
            </div>
            <div className="flex gap-4">
              <Heart size={32} strokeWidth={1.5} />
              <ShoppingCart size={32} strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
