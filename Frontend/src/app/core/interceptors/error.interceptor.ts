import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from "@angular/common/http";
import { Injectable } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Router } from "@angular/router";
import { Observable, throwError } from "rxjs";
import { catchError } from "rxjs/operators";

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(
    private snackBar: MatSnackBar,
    private router: Router,
  ) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler,
  ): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = "An unknown error occurred!";

        if (error.error instanceof ErrorEvent) {
          // Client-side error
          errorMessage = error.error.message;
        } else {
          // Server-side error
          if (error.status === 401) {
            this.router.navigate(["/auth/login"]);
            errorMessage = "Unauthorized access";
          } else if (error.status === 403) {
            errorMessage = "Access forbidden";
          } else if (error.status === 404) {
            errorMessage = "Resource not found";
          } else if (error.status >= 500) {
            errorMessage = "Server error occurred";
          } else {
            errorMessage = error.error?.message || error.message;
          }
        }

        this.snackBar.open(errorMessage, "Close", {
          duration: 5000,
          panelClass: ["error-snackbar"],
        });

        return throwError(() => error);
      }),
    );
  }
}
