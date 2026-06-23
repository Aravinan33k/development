import { Routes } from '@angular/router';
import {Dashboard } from './dashboard/dashboard';
import { Menu } from './menu/menu';
import { About } from './about/about';
import { Gallery } from './gallery/gallery';
import { Contact } from './contact/contact';

export const routes: Routes = [{
    path: '',
    component: Dashboard,
    title: 'Dashboard'
},
{
    path:'menu',
    component:Menu,
    title:'Menu'
},
{
    path:'about',
    component:About,
    title:'About'
},{
path:'gallery',
component:Gallery,
title:'Gallery'
},{
    path:'contact',
    component:Contact,
    title:'Contact'
}













];
