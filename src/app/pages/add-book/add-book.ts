import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../services/book';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-add-book',
  imports: [FormsModule],
  templateUrl: './add-book.html',
})
export class AddBook {

  private bookService = inject(BookService);
  private router = inject(Router);

  title = '';
  author = '';
  rating = 0;

  hasChanges = false;
addBook() {
  this.bookService.addBook({
    id: Date.now(),
    title: this.title,
    author: this.author,
    rating: this.rating,
    image: 'https://picsum.photos/200/300?random=' + Math.random()
  });

  alert(`Libro agregado: ${this.title} 📚`);

  setTimeout(() => {
    this.router.navigate(['/libros']);
  }, 500);
}
}