import { Injectable, signal } from '@angular/core';

export interface Book {
  id: number;
  title: string;
  author: string;
  rating: number;
  image: string;
}

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private books = signal<Book[]>([
  {
    id: 1,
    title: 'Cien años de soledad',
    author: 'Gabriel García Márquez',
    rating: 5,
    image: 'https://covers.openlibrary.org/b/title/Cien%20a%C3%B1os%20de%20soledad-L.jpg'
  },
  {
    id: 2,
    title: '1984',
    author: 'George Orwell',
    rating: 4,
    image: 'https://covers.openlibrary.org/b/title/1984-L.jpg'
  }
]);

  getBooks() {
    return this.books();
  }

  addBook(book: Book) {
    this.books.update(b => [...b, book]);
  }

  getBookById(id: number) {
    return this.books().find(b => b.id === id);
  }
}
