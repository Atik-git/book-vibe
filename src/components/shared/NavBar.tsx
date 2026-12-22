'use client';
import Image from "next/image";
import logo from "@/assets/book.ico"
import Link from "next/link";
import { usePathname } from "next/navigation";

const NavBar = () => {

    const pathName = usePathname();
    console.log(pathName);
    return (
        <nav className="border-t border-gray-300 bg-white">
            <div className="mx-auto flex h-24 max-w-6xl items-center justify-between ">

                <div className="flex justify-center items-center gap-4">

                    {/* Logo */}
                    <Image src={logo} width={50} height={50} alt="" />

                    <Link href="/" className="text-xl font-bold text-gray-900">
                        Book Vibe
                    </Link>
                </div>

                {/* Navigation Links */}
                <div className="flex items-center gap-2">
                    <Link
                        href="/"
                        className={` ${pathName === '/'
                            ? "rounded-md border border-green-500 px-4 py-2 text-sm font-medium text-green-600"
                            : "px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-100"}  `}
                    >
                        Home
                    </Link>

                    <Link
                        href="/listedBooks"
                        className={` ${pathName === '/listedBooks'
                            ? "rounded-md border border-green-500 px-4 py-2 text-sm font-medium text-green-600"
                            : "px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-100"}  `}
                    >
                        Listed Books
                    </Link>

                    <Link
                        href="/pagesToRead"
                        className={` ${pathName === '/pagesToRead'
                            ? "rounded-md border border-green-500 px-4 py-2 text-sm font-medium text-green-600"
                            : "px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-100"}  `}
                    >
                        Pages to Read
                    </Link>
                </div>

                {/* Authentication Buttons */}
                <div className="flex items-center gap-3">
                    <Link
                        href="/signin"
                        className="rounded-md bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
                    >
                        Sign In
                    </Link>

                    <Link
                        href="/signup"
                        className="rounded-md bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-600"
                    >
                        Sign Up
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;