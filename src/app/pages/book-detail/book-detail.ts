import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BookService } from '../../services/book';
import { CommonModule } from '@angular/common'; 


@Component({
  standalone: true,
  selector: 'app-book-detail',
  imports: [CommonModule], // 👈
  templateUrl: './book-detail.html',
  styleUrl: './book-detail.css',
})
export class BookDetail {

  private route = inject(ActivatedRoute);
  private bookService = inject(BookService);

  book: any;

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.book = this.bookService.getBookById(id);
  }
}