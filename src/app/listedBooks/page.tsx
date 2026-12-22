"use client";

import ReadBooks from '@/components/listedbooks/ReadBooks';
import SortByDropDown from '@/components/listedbooks/SortByDropDown';
import WishListBooks from '@/components/listedbooks/WishListBooks';
import { BooksContext } from '@/context/BooksProvider';
import { Book } from '@/types/Books.type';
import { useContext, useState } from 'react';


const ListedBooks = () => {

    const context = useContext(BooksContext);

    if (!context) {
        throw new Error('must wrape the component wiithin the provider');
    }

    const { readBooks, wishlist } = context

    const [activeTab, setActiveTab] = useState<number>(1);

    // sorted bood state 

    const [sortState, setSortState] = useState('rating');

    const sortedReadBooks: Book[] = [...readBooks].sort((a, b) => {
        if (sortState === "rating") {
            return b.rating - a.rating;
        }
        if (sortState === "number-of-pages") {
            return b.totalPages - a.totalPages;
        }
        if (sortState === "publisher-year") {
            return b.yearOfPublishing - a.yearOfPublishing;
        }
        return 0;
    })
    const sortedWishlistBooks: Book[] = [...wishlist].sort((a, b) => {
        if (sortState === "rating") {
            return b.rating - a.rating;
        }
        if (sortState === "number-of-pages") {
            return b.totalPages - a.totalPages;
        }
        if (sortState === "publisher-year") {
            return b.yearOfPublishing - a.yearOfPublishing;
        }
        return 0;
    })



    return (
        <section>
            <div className='max-w-6xl mx-auto'>
                {/* books title of the listed book page */}
                <div className="listed-books-title text-center py-5 text-3xl w-full text-black rounded-2xl bg-gray-200  font-bold">
                    Books
                </div>

                {/* sort by button */}
                <div className='mt-5 mb-5 flex justify-center items-center'>
                    <SortByDropDown readBooks={readBooks} wishlist={wishlist} sortState={sortState} setSortState={setSortState}></SortByDropDown>
                </div>

                {/* tabs to swicth readbooks and wishlist books and placeholder for listed items */}
                <section>
                    {/* tabs */}
                    <div className="flex border-b border-gray-300 mb-6">

                        <button
                            onClick={() => setActiveTab(1)}
                            className={`px-6 py-3 border rounded-t-lg
                                    ${activeTab === 1
                                    ? "bg-white border-gray-300 border-b-white relative z-10"
                                    : "bg-white border-transparent"
                                }`}
                        >
                            Read Books ({readBooks.length})
                        </button>

                        <button
                            onClick={() => setActiveTab(2)}
                            className={`px-6 py-3 border rounded-t-lg
                                    ${activeTab === 2
                                    ? "bg-white border-gray-300 border-b-white relative z-10"
                                    : "bg-white border-transparent"
                                }`}
                        >
                            Wishlist Books ({wishlist.length})
                        </button>

                    </div>

                    {/* rendered component based on active tab */}
                    <div>
                        {activeTab === 1 && <ReadBooks readBooks={sortedReadBooks} ></ReadBooks>}
                        {activeTab === 2 && <WishListBooks wishlist={sortedWishlistBooks}></WishListBooks>}
                    </div>

                </section>
            </div>
        </section>
    );
};

export default ListedBooks;