// app.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <nav class="navbar navbar-dark" style="background:#1a237e">
      <span class="navbar-brand">WAD Angular App</span>
      <div>
        <a class="btn btn-outline-light btn-sm mr-2" routerLink="/register">Register</a>
        <a class="btn btn-outline-light btn-sm mr-2" routerLink="/login">Login</a>
        <a class="btn btn-outline-light btn-sm"       routerLink="/profile">Profile</a>
      </div>
    </nav>
    <div class="container mt-4">
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent { }
