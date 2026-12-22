import { Book } from '@/types/Books.type';
import React from 'react';
import ListedBookCard from './ListedBookCard';

const WishListBooks = ({wishlist}: {wishlist: Book[]}) => {
    return (
         <div className='grid gap-6'>
            {wishlist.map(book => <ListedBookCard key={book.bookId} IreadBook={book}></ListedBookCard>)}
        </div>
    );
};

export default WishListBooks;