import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Klub } from '../models/Klub';


@Injectable({
  providedIn: 'root'
})
export class KlubService {
  private apiUrl = 'https://localhost:7070/api/Klub';

  constructor(private http: HttpClient) {}

  /** GET: svi klubovi */
  getAll(): Observable<Klub[]> {
    return this.http.get<Klub[]>(this.apiUrl)
      .pipe(catchError(this.handleError));
  }

  /** GET: klub po ID */
  getById(id: number): Observable<Klub> {
    return this.http.get<Klub>(`${this.apiUrl}/get/${id}`)
      .pipe(catchError(this.handleError));
  }

  /** GET: klub po imenu */
  getByIme(imeKluba: string): Observable<Klub> {
    return this.http.get<Klub>(`${this.apiUrl}/getIme/${imeKluba}`)
      .pipe(catchError(this.handleError));
  }

  /** GET: klub po gradu */
  getByGrad(grad: string): Observable<Klub[]> {
    return this.http.get<Klub[]>(`${this.apiUrl}/getGrad/${grad}`)
      .pipe(catchError(this.handleError));
  }

  /** GET: klub po državi */
  getByDrzava(drzava: string): Observable<Klub[]> {
    return this.http.get<Klub[]>(`${this.apiUrl}/getDrzava/${drzava}`)
      .pipe(catchError(this.handleError));
  }

  /** POST: kreiranje novog kluba */
  create(klub: Klub): Observable<any> {
    return this.http.post(`${this.apiUrl}/create`, klub)
      .pipe(catchError(this.handleError));
  }

  /** PUT: izmena postojećeg kluba */
  update(id: number, klub: Klub): Observable<any> {
    return this.http.put(`${this.apiUrl}/update/${id}`, klub)
      .pipe(catchError(this.handleError));
  }

  /** DELETE: brisanje kluba */
  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete/${id}`)
      .pipe(catchError(this.handleError));
  }

  
  /** Centralizovano hvatanje grešaka */
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Došlo je do greške.';
    if (error.error instanceof ErrorEvent) {
      // Greška na klijentskoj strani
      errorMessage = `Greška: ${error.error.message}`;
    } else {
      // Greška na serverskoj strani
      errorMessage = `Server greška (${error.status}): ${error.message}`;
    }
    console.error(errorMessage);
    return throwError(() => errorMessage);
  }
}

