import { Book } from '@/types/Books.type';
import React from 'react';
import Image from "next/image";
import ReadButton from '@/components/bookDetails/ReadButton';
import WishlistButton from '@/components/bookDetails/WishlistButton';

const BookDetailsPage = async ({ params }: { params: Promise<{ bookId: string }> }) => {

    const { bookId } = await params;

    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/booksData.json`);
    const books: Book[] = await res.json();

    const book:Book = books.find(book => book.bookId === parseInt(bookId))!;

    const {
    bookName,
    author,
    image,
    category,
    review,
    tags,
    totalPages,
    publisher,
    yearOfPublishing,
    rating,
  } = book;

    return (
        <div>
            <section className="mx-auto max-w-6xl px-4 py-10">
                <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2 lg:gap-12">
                    {/* Left: Book Cover */}
                    <div className="flex min-h-[420px] items-center justify-center rounded-2xl bg-[#F3F3F3] p-10 lg:min-h-[600px] lg:p-16">
                        <div className="relative h-[340px] w-full max-w-[360px] lg:h-[460px]">
                            <Image
                                src={image}
                                alt={bookName}
                                fill
                                sizes="(max-width: 1024px) 100vw, 400px"
                                className="object-contain drop-shadow-xl"
                                priority
                            />
                        </div>
                    </div>

                    {/* Right: Book Details */}
                    <div className="flex flex-col justify-center">
                        <h1 className="mb-4 font-serif text-3xl font-bold text-[#131313] md:text-[40px]">
                            {bookName}
                        </h1>

                        <p className="text-lg font-medium text-[#131313]/80">
                            By : {author}
                        </p>

                        <hr className="my-5 border-t border-[#131313]/15" />

                        <p className="text-lg font-medium text-[#131313]/80">{category}</p>

                        <hr className="my-5 border-t border-[#131313]/15" />

                        {/* Review */}
                        <p className="mb-6 text-base leading-relaxed text-[#131313]/70">
                            <span className="font-bold text-[#131313]">Review : </span>
                            {review}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="mr-1 text-base font-bold text-[#131313]">Tag</span>
                            {tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="rounded-full bg-[#23BE0A]/5 px-4 py-1.5 text-sm font-medium text-[#23BE0A]"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>

                        <hr className="my-6 border-t border-[#131313]/15" />

                        {/* Metadata Table */}
                        <dl className="mb-8 grid max-w-md grid-cols-2 gap-y-3 text-base">
                            <dt className="text-[#131313]/70">Number of Pages:</dt>
                            <dd className="font-semibold text-[#131313]">{totalPages}</dd>

                            <dt className="text-[#131313]/70">Publisher:</dt>
                            <dd className="font-semibold text-[#131313]">{publisher}</dd>

                            <dt className="text-[#131313]/70">Year of Publishing:</dt>
                            <dd className="font-semibold text-[#131313]">{yearOfPublishing}</dd>

                            <dt className="text-[#131313]/70">Rating:</dt>
                            <dd className="font-semibold text-[#131313]">{rating}</dd>
                        </dl>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center gap-4">
                            <ReadButton book={book}></ReadButton>
                            <WishlistButton book={book}></WishlistButton>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BookDetailsPage;