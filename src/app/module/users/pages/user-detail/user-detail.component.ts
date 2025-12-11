import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UserApp, UserLocalService } from 'src/app/services/user-local.service';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.scss']
})
export class UserDetailComponent implements OnInit {
  userId: string | null = null;
  currentUser: UserApp | null = null;

  constructor(private router: ActivatedRoute, private userService: UserLocalService) { }

  ngOnInit(): void {
    this.loadUser();
  }

  loadUser() {
    this.router.params.subscribe((params) => {
      this.userId = params['id'];
      if (this.userId) {
        this.userService.getUserById(this.userId).subscribe(user => {
          if (user) {
            this.currentUser = user;
          }
        });
      }
    });
  }
}
