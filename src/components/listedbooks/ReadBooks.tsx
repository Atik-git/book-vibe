
import { Book } from '@/types/Books.type';
import ListedBookCard from './ListedBookCard';

const ReadBooks = ({readBooks}: {readBooks: Book[]}) => {

    return (
        <div className='grid gap-6'>
            {readBooks.map(book => <ListedBookCard key={book.bookId} IreadBook={book}></ListedBookCard>)}
        </div>
    );
};

export default ReadBooks;