// register/register.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  user = { name: '', email: '', mobile: '', branch: '', password: '' };
  message = '';
  msgType = '';

  constructor(private router: Router) {}

  register() {
    if (!this.user.name || !this.user.email || !this.user.mobile ||
        !this.user.branch || !this.user.password) {
      this.showMsg('danger', 'Please fill in all fields!');
      return;
    }
    if (!/^\d{10}$/.test(this.user.mobile)) {
      this.showMsg('danger', 'Mobile must be 10 digits!');
      return;
    }

    // Save to localStorage
    let users = JSON.parse(localStorage.getItem('angularUsers') || '[]');
    let exists = users.find((u: any) => u.email === this.user.email);
    if (exists) {
      this.showMsg('danger', 'Email already registered!');
      return;
    }
    users.push({ ...this.user });
    localStorage.setItem('angularUsers', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(this.user));

    this.showMsg('success', 'Registered successfully! Redirecting to login...');
    setTimeout(() => this.router.navigate(['/login']), 1500);
  }

  showMsg(type: string, text: string) {
    this.msgType = type;
    this.message = text;
  }
}
