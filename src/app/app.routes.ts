import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { roleGuard } from './guards/role-guard';
import { unsavedChangesGuard } from './guards/unsaved-changes-guard';

export const routes: Routes = [

  {
    path: 'inicio',
    loadComponent: () => import('./pages/home/home').then(m => m.Home)
  },

  {
    path: 'libros',
    loadComponent: () => import('./pages/book-list/book-list').then(m => m.BookList)
  },

  {
    path: 'libros/:id',
    loadComponent: () => import('./pages/book-detail/book-detail').then(m => m.BookDetail)
  },

  {
    path: 'agregar',
    loadComponent: () => import('./pages/add-book/add-book').then(m => m.AddBook),
    canActivate: [authGuard],
    canDeactivate: [unsavedChangesGuard]
  },

  {
    path: 'estadisticas',
    loadComponent: () => import('./pages/stats/stats').then(m => m.Stats),
    canActivate: [authGuard, roleGuard]
  },

  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.Login)
  },

  {
    path: 'sin-permisos',
    loadComponent: () => import('./pages/no-permission/no-permission').then(m => m.NoPermission)
  },

 {
  path: '',
  redirectTo: 'login',
  pathMatch: 'full'
},

{
  path: '**',
  redirectTo: 'login'
}
];