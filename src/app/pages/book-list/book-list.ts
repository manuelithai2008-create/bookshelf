import { Component, inject } from '@angular/core';
import { BookService } from '../../services/book';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common'; 

@Component({
  standalone: true,
  selector: 'app-book-list',
  imports: [CommonModule, FormsModule, RouterModule], 
  templateUrl: './book-list.html',
  styleUrl: './book-list.css'
})
export class BookList {
  private bookService = inject(BookService);

  books = this.bookService.getBooks();

  search = '';
 

get filteredBooks() {
  return this.books.filter(book =>
    book.title.toLowerCase().includes(this.search.toLowerCase())
  );
}
}
