import { Component, signal } from '@angular/core';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { User } from "./user/user";
import { Home } from "./home/home";
import { Header } from "./shared/header/header";
import { NgIf } from "@angular/common";
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, User, Home, Header, NgIf],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  hideHeader = false;
  protected readonly title = signal('ecomm-frontend');

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.hideHeader = event.urlAfterRedirects.includes('/auth');
    });
  }
}
