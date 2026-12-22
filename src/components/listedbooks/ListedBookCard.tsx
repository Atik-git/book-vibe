import { Book } from '@/types/Books.type';
import Image from 'next/image';
import Link from "next/link";
import { MapPin, Users, FileText } from "lucide-react";

const ListedBookCard = ({ IreadBook }: { IreadBook: Book }) => {

    const {
        bookId,
        bookName,
        author,
        image,
        tags,
        yearOfPublishing,
        publisher,
        totalPages,
        category,
        rating
    } = IreadBook;
    return (
        <div className="flex flex-col sm:flex-row gap-5 p-4 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">

            {/* Book Image */}
            <div className="bg-gray-100 rounded-xl p-4 flex justify-center items-center sm:w-44 shrink-0">
                <Image
                    src={image}
                    alt={bookName}
                    width={200}
                    height={200}
                    className="w-32 h-44 object-contain"
                />
            </div>

            {/* Book Information */}
            <div className="flex-1 min-w-0">

                {/* Title & Author */}
                <div className="mb-3">
                    <h2 className="text-xl font-bold text-gray-900">
                        {bookName}
                    </h2>

                    <p className="text-sm text-gray-600 mt-2">
                        By : {author}
                    </p>
                </div>

                {/* Tags & Publishing Year */}
                <div className="flex flex-wrap items-center gap-3 mb-4">

                    <span className="font-semibold text-sm">
                        Tag
                    </span>

                    {tags?.map((tag, index) => (
                        <span
                            key={index}
                            className="text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full"
                        >
                            #{tag}
                        </span>
                    ))}

                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin size={17} />
                        <span>Year of Publishing: {yearOfPublishing}</span>
                    </div>

                </div>

                {/* Publisher & Pages */}
                <div className="flex flex-wrap items-center gap-5 text-sm text-gray-500 mb-4">

                    <div className="flex items-center gap-2">
                        <Users size={17} />
                        <span>Publisher: {publisher}</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <FileText size={17} />
                        <span>Page {totalPages}</span>
                    </div>

                </div>

                <hr className="border-gray-200 mb-3" />

                {/* Category, Rating & Details */}
                <div className="flex flex-wrap items-center gap-3">

                    <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm">
                        Category: {category}
                    </span>

                    <span className="bg-orange-100 text-orange-500 px-4 py-2 rounded-full text-sm">
                        Rating: {rating}
                    </span>

                    <Link
                        href={`/${bookId}`}
                        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors"
                    >
                        View Details
                    </Link>

                </div>

            </div>
        </div>
    );
};

export default ListedBookCard;