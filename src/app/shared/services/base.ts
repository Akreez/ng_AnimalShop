import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';

export interface Allat{
  id?: number,
  name: string,
  type: string,
  price: number
}

@Injectable({
  providedIn: 'root',
})
export class Base {
  private http = inject(HttpClient);
  private readonly apiURL="https://localhost:7298/api/Animals/";

  private _allatok = signal<Allat[]>([]);
  private _loading = signal(false);
  private _error = signal<string | null>(null);

  allatok = this._allatok.asReadonly();
  loading = this._loading.asReadonly();
  error = this._error.asReadonly();

  loadAll(){
    this._loading.set(true)
    this._error.set(null)

    this.http.get<Allat[]>(this.apiURL).subscribe(
      {
        next: data=>{
          this._allatok.set(data)
          this._loading.set(false)
        },
        error: err=>{
          console.log(err)
          this._error.set("Nem sikerült lekérni."+err.text)
          this._loading.set(false)
        }      
      }
    )
  };

  addAnimal(allat: Omit<Allat, 'id'>){
    this._loading.set(true)
    this._error.set(null)

    this.http.post(this.apiURL, allat).subscribe({
      next: ()=>this.loadAll(),
      error: err=>{
        console.log(err)
        this._error.set("Nem sikerült létrehozni."+err.text)
        this._loading.set(false)
      }
    })
  };

  putAnimal(allat: Allat){
    this._loading.set(true)
    this._error.set(null)

    this.http.put(this.apiURL+allat.id, allat).subscribe({
      next: ()=>this.loadAll(),
      error: err=>{
        console.log(err)
        this._error.set("Nem sikerült módosítani."+err.text)
        this._loading.set(false)
      }
    })
  };

  deleteAnimal(allat: Allat){
    this._loading.set(true)
    this._error.set(null)

    this.http.delete(this.apiURL+allat.id).subscribe({
      next: ()=>this.loadAll(),
      error: err=>{
        console.log(err)
        this._error.set("Nem sikerült törölni.")
        this._loading.set(false)
      }
    })
  };
}
