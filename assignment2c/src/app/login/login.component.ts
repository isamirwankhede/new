// login/login.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email    = '';
  password = '';
  message  = '';
  msgType  = '';

  constructor(private router: Router) {}

  login() {
    if (!this.email || !this.password) {
      this.showMsg('danger', 'Please enter email and password!');
      return;
    }
    let users = JSON.parse(localStorage.getItem('angularUsers') || '[]');
    let user  = users.find((u: any) => u.email === this.email && u.password === this.password);

    if (user) {
      localStorage.setItem('loggedInUser', JSON.stringify(user));
      this.showMsg('success', 'Login successful! Redirecting...');
      setTimeout(() => this.router.navigate(['/profile']), 1200);
    } else {
      this.showMsg('danger', 'Invalid email or password!');
    }
  }

  showMsg(type: string, text: string) {
    this.msgType = type;
    this.message = text;
  }
}
