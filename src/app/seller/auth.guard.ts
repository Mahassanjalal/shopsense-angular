import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const AuthGuard = () => {
  const router = inject(Router);
  
  if (localStorage.getItem('seller-token') != null) {
    return true;
  }
  router.navigate(['seller/auth']);
  return false;
};
