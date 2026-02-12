import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule],
    templateUrl: './login.html',
    styleUrls: ['./login.css']
})
export class LoginComponent {

    email = '';
    password = '';
    errorMessage = '';

    constructor(private router: Router) { }

    onLogin() {

        const users = JSON.parse(localStorage.getItem('users') || '[]');

        const user = users.find((u: any) =>
            u.email === this.email && u.password === this.password
        );

        if (user) {
            localStorage.setItem('isLoggedIn', 'true');
            this.router.navigate(['/dashboard']);
        } else {
            this.errorMessage = "Account does not exist or incorrect password!";
        }
    }
}
