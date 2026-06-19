import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, doc, deleteDoc } from 'firebase/firestore';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FirebaseService {
  private db = getFirestore(initializeApp(environment.firebase));
  private colRef = collection(this.db, 'itens');

  async create(nome: string) { return await addDoc(this.colRef, { nome }); }
  async read() { return await getDocs(this.colRef); }
  async delete(id: string) { return await deleteDoc(doc(this.db, 'itens', id)); }
}