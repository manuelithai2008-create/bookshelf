import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private user = signal<{ name: string; role: string } | null>(null);

  isAuthenticated = computed(() => this.user() !== null);

  isAdmin = computed(() => this.user()?.role === 'admin');

  login(name: string) {
    this.user.set({ name, role: 'admin' }); 
  }

  logout() {
    this.user.set(null);
  }

  getUser() {
    return this.user();
  }
}