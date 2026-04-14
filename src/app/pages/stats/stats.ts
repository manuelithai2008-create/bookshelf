import { Component, computed, inject } from '@angular/core';
import { BookService } from '../../services/book';

@Component({
  standalone: true,
  selector: 'app-stats',
  templateUrl: './stats.html',
  styleUrl: './stats.css'
})
export class Stats {

  private bookService = inject(BookService);

  books = this.bookService.getBooks();

  totalBooks = computed(() => this.books.length);

  averageRating = computed(() => {
    if (this.books.length === 0) return 0;
    return this.books.reduce((acc, b) => acc + b.rating, 0) / this.books.length;
  });
}