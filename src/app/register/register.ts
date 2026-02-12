import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './register.html',
    styleUrls: ['./register.css']
})
export class RegisterComponent {

    name: string = '';
    email: string = '';
    password: string = '';

    constructor(private auth: AuthService, private router: Router) { }

    onRegister() {

        if (!this.name || !this.email || !this.password) {
            alert("All fields are required");
            return;
        }

        const users = JSON.parse(localStorage.getItem('users') || '[]');

        users.push({
            name: this.name,
            email: this.email,
            password: this.password
        });

        localStorage.setItem('users', JSON.stringify(users));

        alert("Registration Successful!");

        this.router.navigate(['/login']);
    }
}
