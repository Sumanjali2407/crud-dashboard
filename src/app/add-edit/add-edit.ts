import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-add-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './add-edit.html',
  styleUrls: ['./add-edit.css']
})
export class AddEditComponent {

  user = { name: '', email: '' };
  index: number | null = null;

  constructor(private router: Router, private route: ActivatedRoute) {
    const id = this.route.snapshot.params['id'];

    if (id !== undefined) {
      this.index = +id;
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      this.user = users[this.index];
    }
  }

  save(): void {
    if (!this.user.name || !this.user.email) {
      alert('⚠ Please enter all details!');
      return;
    }

    let users = JSON.parse(localStorage.getItem('users') || '[]');

    if (this.index !== null) {
      users[this.index] = this.user;
      alert('✅ User updated successfully!');
    } else {
      users.push(this.user);
      alert('🎉 User added successfully!');
    }

    localStorage.setItem('users', JSON.stringify(users));
    this.router.navigate(['/']);
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}
