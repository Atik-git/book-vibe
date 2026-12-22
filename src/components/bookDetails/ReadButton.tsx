"use client";
import { BooksContext } from '@/context/BooksProvider';
import { Book } from '@/types/Books.type';
import { read } from 'fs';
import React, { useContext } from 'react';




const ReadButton = ({ book }: { book: Book }) => {

    const context = useContext(BooksContext);

    if (!context) {
        throw new Error("ReadButton must be used inside  BooksProvider");
    }

    const { readBooks, setReadBooks } = context;

    const handleReadBook = () => {

        const isPresent: boolean = readBooks.some(arrBook => arrBook.bookId === book.bookId)
        if (!isPresent) {
            setReadBooks([...readBooks, book]);
            alert(`you have read ${book.bookName}`);
        }else{
            alert(`${book.bookName} already exist in the read list!`);
        }

    }

    return (
        <button
            type="button"
            onClick={() => handleReadBook()}
            className="rounded-lg border border-[#131313]/30 bg-white px-7 py-3 text-base font-semibold text-[#131313] transition hover:bg-[#F3F3F3]"
        >
            Read
        </button>
    );
};

export default ReadButton;