import { Routes } from '@angular/router';
import { PROPERTY } from './core/property.data';

const t = (page: string) => `${page} · ${PROPERTY.name}`;

export const routes: Routes = [
  { path: '', title: `${PROPERTY.name} · จองห้องพักตรงกับที่พัก`, loadComponent: () => import('./pages/home/home').then((m) => m.Home) },
  { path: 'rooms', title: t('เลือกห้องพัก'), loadComponent: () => import('./pages/rooms/rooms').then((m) => m.Rooms) },
  { path: 'rooms/:id', title: t('รายละเอียดห้องพัก'), loadComponent: () => import('./pages/room-detail/room-detail').then((m) => m.RoomDetail) },
  { path: 'checkout/:id', title: t('ยืนยันการจอง'), loadComponent: () => import('./pages/checkout/checkout').then((m) => m.Checkout) },
  { path: 'bookings', title: t('การจองของฉัน'), loadComponent: () => import('./pages/my-bookings/my-bookings').then((m) => m.MyBookings) },
  { path: '**', redirectTo: '' },
];
