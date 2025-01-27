import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthInterceptorService implements HttpInterceptor {
  constructor(private router: Router) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    // // Add token to the request if it exists
    // const token = localStorage.getItem('authToken'); // Retrieve token from localStorage
    // let modifiedReq = req;

    // if (token) {
    //   modifiedReq = req.clone({
    //     setHeaders: {
    //       Authorization: `Bearer ${token}`,
    //     },
    //   });
    // }

    return next.handle(req).pipe(
      catchError((error) => {
        if (error instanceof HttpErrorResponse) {
          if (error?.error?.message === "Token is expired") {
            this.handleUnauthorized(this.router.url);
          }
        }
        return throwError(error);
      })
    );
  }

//   // Check if the token has expired
//   private isTokenExpired(token: string | null): boolean {
//     if (!token) return true;

//     try {
//       const payload = JSON.parse(atob(token.split('.')[1])); // Decode JWT payload
//       const expiration = payload.exp * 1000; // Convert to milliseconds
//       return Date.now() > expiration; // Check if expired
//     } catch (e) {
//       return true; // If decoding fails, consider it expired
//     }
//   }

  // Handle redirect based on the URL prefix
  private handleUnauthorized(url: string): void {
    if (url.startsWith('/customer')) {
        localStorage.removeItem('customer-jwt');
      localStorage.removeItem('customer-token');
      this.router.navigate(['/customer/auth']);
    } else if (url.startsWith('/seller')) {
        localStorage.removeItem('seller-jwt');
        localStorage.removeItem('seller-token');
        this.router.navigate(['/seller/auth']);
    } else if (url.startsWith('/admin')) {
        localStorage.removeItem('admin-jwt');
        localStorage.removeItem('admin-token');
        this.router.navigate(['/admin/auth']);
    } else {
      this.router.navigate(['/login']); // Fallback login route
    }
  }
}
