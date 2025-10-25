import { Routes } from '@angular/router';
import { HomeComponent } from './Components/home/home';
import { Contact } from './Components/contact/contact';
import { AddAboutUs } from './Components/add-about-us/add-about-us';

export const routes: Routes = [
    {path:"", component:HomeComponent},
    {path:"contact", component:Contact},
    {path:"addaboutus", component:AddAboutUs}
];
