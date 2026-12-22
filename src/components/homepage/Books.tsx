import { Book } from "@/types/Books.type";
import BooksCard from "../shared/BooksCard";

const getBooks = async(): Promise<Book[]> => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/booksData.json`);
    const data = await res.json()
    return data
}

const Books = async() => {

    const books: Book[] = await getBooks()
    return (
        <section className="my-14">
            <div className="max-w-6xl mx-auto">
                {/* books section title */}
                <h2 className=" text-4xl font-bold text-center mb-6">Books: {books.length}</h2>

                {/* book cards */}
                <div className="grid grid-cols-3 gap-4">
                    {books.map(book => <BooksCard key={book.bookId} book={book} ></BooksCard>)}
                </div>

            </div>
        </section>
    );
};

export default Books;