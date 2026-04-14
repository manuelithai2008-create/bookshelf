import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [FormsModule, NgIf], 
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  private router = inject(Router);

  isRegister = signal(false);

  name = '';
  lastname = '';
  cedula = '';
  password = '';

  error = signal('');

  toggle() {
    console.log('TOGGLE FUNCIONA'); 
    this.isRegister.set(!this.isRegister());
  }

  submit() {

  // 📝 REGISTRO
  if (this.isRegister()) {

    if (!this.name || !this.lastname || !this.cedula || !this.password) {
      this.error.set('Completa todos los campos');
      return;
    }

    // guardar usuario (simulado)
    localStorage.setItem('user', this.cedula);

    // mensaje
    alert('Cuenta creada correctamente ✅');

    // limpiar campos
    this.name = '';
    this.lastname = '';
    this.cedula = '';
    this.password = '';

    // volver a login
    this.isRegister.set(false);

    return;
  }

  // 🔐 LOGIN
  if (!this.cedula || !this.password) {
    this.error.set('Ingresa tus datos');
    return;
  }

  localStorage.setItem('user', this.cedula);
  this.router.navigate(['/inicio']);
}
}