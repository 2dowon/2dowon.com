import Link from "next/link";
import Image from "../common/Image";
import SearchButton from "../search/SearchButton";
import HeaderNav from "./HeaderNav";
import LogoImage from "/public/static/images/logo.png";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 h-(--header-height) w-full bg-background/80 px-[1rem] backdrop-blur-sm pc:px-[2rem]">
      <div className="mx-auto flex h-full max-w-[50rem] items-center justify-between">
        <Link href="/" className="group flex items-center gap-x-[0.5rem]">
          <Image
            src={LogoImage}
            alt="2dowon blog logo"
            width={300}
            height={300}
            className="h-[2rem] w-[2rem] object-contain transition duration-300 ease-out group-hover:-translate-y-[2px] group-hover:drop-shadow-md group-active:translate-y-0 motion-reduce:transition-none motion-reduce:group-hover:translate-none pc:h-[2.25rem] pc:w-[2.25rem]"
          />
        </Link>

        <div className="flex items-center gap-x-[0.3rem]">
          <HeaderNav />
          <SearchButton />
        </div>
      </div>
    </header>
  );
};

export default Header;
