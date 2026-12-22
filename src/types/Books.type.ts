import { Dispatch, SetStateAction } from "react";

export interface Book {
  bookId: number;
  bookName: string;
  author: string;
  image: string;
  review: string;
  totalPages: number;
  rating: number;
  category: string;
  tags: string[];
  publisher: string;
  yearOfPublishing: number;
}

export interface BookContextType {
  readBooks: Book[];
  setReadBooks: React.Dispatch<React.SetStateAction<Book[]>>;
  wishlist: Book[];
  setWishlist: React.Dispatch<React.SetStateAction<Book[]>>;
}

export interface SortByDropDownType{
  readBooks: Book[];
  wishlist: Book[];
  sortState: string;
  setSortState: Dispatch<SetStateAction<string>>;
}