import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private baseUrl = 'https://openlibrary.org';

  constructor(private http: HttpClient) { }

  // Récupérer tous les livres d'informatique
  getBooks(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/subjects/computers.json`);
  }

  // Récupérer un livre par son ID
  getBookById(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/works/${id}.json`);
  }

  // Rechercher par titre
  searchByTitle(title: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/search.json?title=${title}`);
  }

  // Rechercher par année
  searchByYear(year: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/search.json?first_publish_year=${year}`);
  }
}
