import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  getPokemon(nome: string) {
    return this.http.get(`https://pokeapi.co/api/v2/pokemon/${nome.toLowerCase()}`);
  }
}