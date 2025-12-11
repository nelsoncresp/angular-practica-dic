import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, map, catchError, throwError } from 'rxjs';

// --- Interfaces ---

// Target Interface (Internal App)
export interface UserApp {
  id: string;
  nombre: string;
  apellido: string;
  email: string;
  edad: number;
  imagen: string;
}

// Source Interface (API Raw)
export interface RandomUserResponse {
  results: {
    login: { uuid: string };
    name: { first: string; last: string };
    email: string;
    dob: { age: number };
    picture: { large: string };
  }[];
  info: {
    seed: string;
    results: number;
    page: number;
    version: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class UserLocalService {
  private apiUrl = 'https://randomuser.me/api/';

  // State Management
  private usersSubject = new BehaviorSubject<UserApp[]>([]);
  public users$ = this.usersSubject.asObservable(); // Component subscribes to this

  constructor(private http: HttpClient) { }

  /**
   * Loads users from API and updates local state.
   */
  loadUsers(page: number = 1, results: number = 20): Observable<boolean> {
    const params = {
      results: results.toString(),
      inc: 'login,name,email,picture,dob',
      seed: 'cursoangular', // Consistent seed
      nat: 'es',
      page: page.toString()
    };

    return this.http.get<RandomUserResponse>(this.apiUrl, { params }).pipe(
      map(response => {
        const mappedUsers: UserApp[] = response.results.map(u => ({
          id: u.login.uuid,
          nombre: u.name.first,
          apellido: u.name.last,
          email: u.email,
          edad: u.dob.age,
          imagen: u.picture.large
        }));

        this.usersSubject.next(mappedUsers);
        return true;
      }),
      catchError(error => {
        console.error('API Error:', error);
        return throwError(() => error);
      })
    );
  }

  // --- CRUD Operations (Local State) ---

  getUsers(): Observable<UserApp[]> {
    return this.users$;
  }

  getUserById(id: string): Observable<UserApp | undefined> {
    // Find in current state
    return this.users$.pipe(
      map(users => users.find(u => u.id === id))
    );
  }

  addUser(user: Omit<UserApp, 'id' | 'imagen'>): Observable<boolean> {
    // Simulate API delay and success
    const currentUsers = this.usersSubject.value;
    const newUser: UserApp = {
      id: crypto.randomUUID(), // Generate local UUID
      imagen: 'https://randomuser.me/api/portraits/lego/1.jpg', // Placeholder image
      ...user
    };

    // Add to beginning of list
    this.usersSubject.next([newUser, ...currentUsers]);
    return new BehaviorSubject(true).asObservable(); // Return success observable
  }

  updateUser(updatedUser: UserApp): Observable<boolean> {
    const currentUsers = this.usersSubject.value;
    const index = currentUsers.findIndex(u => u.id === updatedUser.id);

    if (index !== -1) {
      const newUsers = [...currentUsers];
      // Preserve image if not passed (though our edit form builds a full object usually, sticking to safe merge)
      newUsers[index] = { ...newUsers[index], ...updatedUser };
      this.usersSubject.next(newUsers);
      return new BehaviorSubject(true).asObservable();
    }
    return throwError(() => new Error('User not found'));
  }

  deleteUser(id: string): Observable<boolean> {
    const currentUsers = this.usersSubject.value;
    const filteredUsers = currentUsers.filter(u => u.id !== id);
    this.usersSubject.next(filteredUsers);
    return new BehaviorSubject(true).asObservable();
  }
}
