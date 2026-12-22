"use client";
import { Book } from "@/types/Books.type";
import { ChevronDown } from "lucide-react";
import { Dispatch, SetStateAction, useState } from "react";


export default function SortByDropDown({readBooks, wishlist, sortState, setSortState}: {readBooks: Book[]; wishlist:Book[]; sortState: string; setSortState: Dispatch<SetStateAction<string>>}) {

    const [isDropDownOpen, setIsDropDownOpen] = useState<boolean>(false);
    


    


    function handleSortByButtonClicked(){
       setIsDropDownOpen(prev => !prev);
    }
    return (
        <div className="w-36 text-center bg-gray-300 rounded-md">
            {/* dropdown button */}
                <button 
                onClick={() => handleSortByButtonClicked()}
                className="flex justify-center w-full py-2 items-center text-center bg-green-500 hover:bg-green-600 text-white font-semibold rounded-md">
                    Sort by
                    <ChevronDown className="ml-2"></ChevronDown>
                </button>
                

            {/* dropdown menu */}
            <div className={` overflow-hidden transition-all duration-300 ease-in-out 
                ${isDropDownOpen
                ? "max-h-40 opacity-100" 
                : "max-h-0 opacity-0" }`} >
                {/* rating */}
                <button 
                onClick={() => setSortState("rating")}
                className="py-1 w-full hover:bg-gray-400 rounded-md">rating</button>
                {/* number of pages */}
                <button 
                onClick={() => setSortState("number-of-pages")}
                className="py-1 w-full hover:bg-gray-400 rounded-md">number of pages</button>
                {/* publisher year */}
                <button 
                onClick={() => setSortState("publisher-year")}
                className="py-1 w-full hover:bg-gray-400 rounded-md">publisher year</button>
            </div>
        </div>
    );
};