import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    constructor(private router: Router) { }

    login(email: string, password: string): boolean {
        if (email && password) {
            localStorage.setItem('isLoggedIn', 'true');
            return true;
        }
        return false;
    }

    register(data: any) {
        localStorage.setItem('user', JSON.stringify(data));
    }

    logout() {
        localStorage.removeItem('isLoggedIn');
        this.router.navigate(['/login']);
    }

    isLoggedIn(): boolean {
        return localStorage.getItem('isLoggedIn') === 'true';
    }
}
