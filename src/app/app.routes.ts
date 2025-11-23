import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Products } from './products/products';
import { Career } from './career/career';
import { Contact } from './contact/contact';
import { User } from './user/user';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'about', component: About},
    {path: 'products', component: Products},
    {path: 'career', component: Career},
    {path: 'contact', component: Contact},
    {path: 'auth', component: User}
];
