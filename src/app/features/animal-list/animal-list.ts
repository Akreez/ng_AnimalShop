import { Component, inject, OnInit } from '@angular/core';
import { Allat, Base } from '../../shared/services/base';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-animal-list',
  imports: [FormsModule],
  templateUrl: './animal-list.html',
  styleUrl: './animal-list.css',
})
export class AnimalList implements OnInit{
  private animalService = inject(Base);

  allatok = this.animalService.allatok;
  loading = this.animalService.loading;
  error = this.animalService.error;

  newAnimal: Omit<Allat, "id">={
    name:"",
    type:"",
    price:0
  }

  refresh(){
    this.animalService.loadAll();
  };

  ngOnInit(): void {
    this.refresh()
  };

  deleteAnimal(a: Allat){
    if(a.id){
      this.animalService.deleteAnimal(a)
    }
  };

  putAnimal(a:Allat){
    if(!a.id) return;
    this.animalService.putAnimal(a)
  };

  postAnimal(){
    this.animalService.addAnimal(this.newAnimal)
    this.newAnimal = {
      name:"",
      type:"",
      price:0
    }
  }

}
