import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'StayDee · จองที่พัก', loadComponent: () => import('./pages/home/home').then((m) => m.Home) },
  { path: 'stays', title: 'ค้นหาที่พัก · StayDee', loadComponent: () => import('./pages/stay-list/stay-list').then((m) => m.StayList) },
  { path: 'stays/:id', title: 'รายละเอียดที่พัก · StayDee', loadComponent: () => import('./pages/stay-detail/stay-detail').then((m) => m.StayDetail) },
  { path: 'checkout/:id', title: 'ยืนยันการจอง · StayDee', loadComponent: () => import('./pages/checkout/checkout').then((m) => m.Checkout) },
  { path: 'bookings', title: 'การจองของฉัน · StayDee', loadComponent: () => import('./pages/my-bookings/my-bookings').then((m) => m.MyBookings) },
  { path: '**', redirectTo: '' },
];
