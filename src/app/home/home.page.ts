import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ApiService } from '../services/api';
import { FirebaseService } from '../services/firebase';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class HomePage implements OnInit {
  termoBusca: string = '';
  pokemonBuscado: any = null;
  meusPokemons: any[] = [];

  constructor(private api: ApiService, private fb: FirebaseService) {}

  ngOnInit() {
    this.carregarPokedex();
  }

  buscarNaApi() {
    if (!this.termoBusca) return;
    this.api.getPokemon(this.termoBusca).subscribe({
      next: (res: any) => this.pokemonBuscado = res,
      error: () => {
        alert('Pokémon não encontrado!');
        this.pokemonBuscado = null;
      }
    });
  }

  async capturar() {
    if (!this.pokemonBuscado) return;
    await this.fb.create(this.pokemonBuscado.name);
    this.pokemonBuscado = null;
    this.termoBusca = '';
    this.carregarPokedex();
  }

  async carregarPokedex() {
    const querySnapshot = await this.fb.read();
    this.meusPokemons = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  async soltar(id: string) {
    await this.fb.delete(id);
    this.carregarPokedex();
  }
}