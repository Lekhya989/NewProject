import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const accessToken = localStorage.getItem('accessToken');

  const isValidJwt = accessToken && accessToken.split('.').length === 3;

  if (isValidJwt) {
    try {
      const decoded: any = jwtDecode(accessToken);
   
      if (!decoded || decoded.role) {
        console.error('Decoded token missing userType');
        router.navigate(['/auth/login']);
        return false;
      }

      // Optional: Check for expiration
      const currentTimestamp = Math.floor(Date.now() / 1000);
      if (decoded.exp && decoded.exp < currentTimestamp) {
        console.warn('Token has expired');
        router.navigate(['/auth/login']);
        return false;
      }

      const userRole = decoded.role;
      const expectedRoles = route.data?.['userType'] as string[] | undefined;

      if (!expectedRoles || !expectedRoles.includes(userRole)) {
        return true;
      } else {
        console.warn('Access denied: role mismatch');
        router.navigate(['/auth/login']);
        return false;
      }
    } catch (err) {
      console.error('Error decoding JWT', err);
      router.navigate(['/auth/login']);
      return false;
    }
  }

  console.warn('No valid access token found or malformed token');
  router.navigate(['/auth/login']);
  return false;
};
