"use client";
import { BooksContext } from '@/context/BooksProvider';
import { Book } from '@/types/Books.type';
import React, { useContext } from 'react';

const WishlistButton = ({book}: {book: Book}) => {

    const context = useContext(BooksContext);

    if(!context){
        throw new Error("must wraped with provider");
    }

    const {wishlist, setWishlist} = context;

    const handleWishlistBooks = () => {

        const isPresent = wishlist.some(arrBook => arrBook.bookId === book.bookId);

        if(!isPresent){

            setWishlist([...wishlist, book])
            alert(`you have added ${book.bookName} in the wishlist`)
        }else{
            alert(`${book.bookName} already exist in the wishlist!`)
        }

    }

    return (
        <button
            type="button"
            onClick={() => handleWishlistBooks()}
            className="rounded-lg bg-[#50B1C9] px-7 py-3 text-base font-semibold text-white transition hover:bg-[#419ab0]"
        >
            Wishlist
        </button>
    );
};

export default WishlistButton;