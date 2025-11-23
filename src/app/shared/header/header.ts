import { Component } from '@angular/core';
import { CommonModule } from "@angular/common";
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})

export class Header {
  menuOpen = false;
  items = [
    {name: 'Home', path: '/'}, 
    {name: 'Our Products', path: '/products'}, 
    {name: 'About Us', path: '/about'}, 
    {name: 'Contact', path: '/contact'},
    {name: 'Career', path: '/career'} 
  ];

}
