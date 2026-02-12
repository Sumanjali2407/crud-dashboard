import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  users: any[] = [];
  searchText: string = '';

  constructor(
    private router: Router,
    private auth: AuthService
  ) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    const data = localStorage.getItem('users');
    this.users = data ? JSON.parse(data) : [];
  }

  filteredUsers() {
    return this.users.filter(user =>
      user.name?.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  goToList() {
    this.router.navigate(['/dashboard']);
  }

  goToAdd() {
    this.router.navigate(['/add-edit']);
  }

  editUser(index: number) {
    localStorage.setItem('editIndex', index.toString());
    this.router.navigate(['/add-edit']);
  }

  deleteUser(index: number) {
    this.users.splice(index, 1);
    localStorage.setItem('users', JSON.stringify(this.users));
  }

  logout() {
    this.auth.logout();
  }
}
