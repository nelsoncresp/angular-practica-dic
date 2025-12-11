import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserApp, UserLocalService } from 'src/app/services/user-local.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {
  userList: UserApp[] = [];
  isLoading = false;
  error = '';
  currentPage = 1;

  // Modal State
  showDeleteModal = false;
  userToDeleteId: string | null = null;

  // Toast State
  showToast = false;
  toastMessage = '';
  constructor(private router: Router, private userService: UserLocalService) { }

  ngOnInit(): void {
    // Initial Load
    this.loadPage(this.currentPage);

    // Subscribe to state changes (handles API load, add, delete updates)
    this.userService.users$.subscribe(users => {
      this.userList = users;
    });
  }

  loadPage(page: number) {
    this.isLoading = true;
    this.error = ''; // Reset error
    this.userService.loadUsers(page).subscribe({
      next: () => {
        this.isLoading = false;
        this.currentPage = page;
      },
      error: (err) => {
        this.isLoading = false;
        this.error = 'Error al cargar usuarios. Por favor verifique su conexión.';
        console.error(err);
      }
    });
  }

  nextPage() {
    this.loadPage(this.currentPage + 1);
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.loadPage(this.currentPage - 1);
    }
  }

  borrarUsuario(id: string) {
    this.userToDeleteId = id;
    this.showDeleteModal = true;
  }

  cancelDelete() {
    this.showDeleteModal = false;
    this.userToDeleteId = null;
  }

  confirmDelete() {
    if (this.userToDeleteId) {
      this.userService.deleteUser(this.userToDeleteId).subscribe(() => {
        this.showDeleteModal = false;
        this.showToastMessage('Usuario eliminado correctamente');
        this.userToDeleteId = null;
      });
    }
  }

  showToastMessage(msg: string) {
    this.toastMessage = msg;
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }
}
