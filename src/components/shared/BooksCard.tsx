import { Book } from "@/types/Books.type";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

interface BooksCardProps {
    book: Book
}

const BooksCard = ({ book }: BooksCardProps) => {

    const { bookId, bookName, author, image, tags, category, rating } = book;

    return (
        <div >
            <Link
                href={`/${bookId}`}
                className="group block w-full  rounded-2xl border border-[#131313]/15 bg-white p-6 transition-shadow hover:shadow-md"
            >
                {/* Image Container */}
                <div className="mb-6 flex h-[230px] w-full items-center justify-center rounded-2xl bg-[#F3F3F3] p-6">
                    <div className="relative h-full w-[134px] transition-transform duration-300 group-hover:scale-105">
                        <Image
                            src={image}
                            alt={bookName}
                            fill
                            sizes="134px"
                            className="object-contain drop-shadow-md"
                        />
                    </div>
                </div>

                {/* Tags */}
                <div className="mb-4 flex flex-wrap gap-3">
                    {tags.slice(0, 2).map((tag) => (
                        <span
                            key={tag}
                            className="rounded-full bg-[#23BE0A]/5 px-4 py-1.5 text-sm font-medium text-[#23BE0A]"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Title & Author */}
                <h3 className="mb-3 font-serif text-2xl font-bold text-[#131313] line-clamp-1">
                    {bookName}
                </h3>
                <p className="text-base font-medium text-[#131313]/80">
                    By : {author}
                </p>

                {/* Dashed Divider */}
                <hr className="my-5 border-t border-dashed border-[#131313]/15" />

                {/* Footer: Category & Rating */}
                <div className="flex items-center justify-between text-base font-medium text-[#131313]/80">
                    <span>{category}</span>
                    <div className="flex items-center gap-2">
                        <span>{rating.toFixed(2)}</span>
                        <Star className="h-5 w-5 text-[#424242]" strokeWidth={1.75} />
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default BooksCard;