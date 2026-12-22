"use client";
import { Book, BookContextType } from '@/types/Books.type';
import React, { useState } from 'react';
import { createContext } from 'react';

export const BooksContext = createContext<BookContextType | null>(null);

const BooksProvider = ({
    children
}: {
    children: React.ReactNode
}) => {


    const [readBooks, setReadBooks] = useState<Book[]>([]);
    const [wishlist, setWishlist] = useState<Book[]>([]);


    const sharedData: BookContextType = {
        readBooks,
        setReadBooks,
        wishlist,
        setWishlist
    }

    return (
        <BooksContext.Provider value={sharedData}>{children}</BooksContext.Provider>
    )
};

export default BooksProvider;