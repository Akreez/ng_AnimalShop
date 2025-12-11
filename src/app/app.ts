import { Component, signal } from '@angular/core';
import { AnimalList } from './features/animal-list/animal-list';

@Component({
  selector: 'app-root',
  imports: [AnimalList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AnimalShop');
}
