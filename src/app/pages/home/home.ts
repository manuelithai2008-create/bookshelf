import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common'; 

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [RouterModule, CommonModule], 
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  
  books = [
    {
      id: 1,
      title: 'Cien años de soledad',
      image: 'https://covers.openlibrary.org/b/id/8228691-L.jpg'
    },
    {
      id: 2,
      title: 'El principito',
      image: 'https://covers.openlibrary.org/b/id/10521258-L.jpg'
    },
    {
      id: 3,
      title: 'Don Quijote',
      image: 'https://covers.openlibrary.org/b/id/8231856-L.jpg'
    }
  ];

}