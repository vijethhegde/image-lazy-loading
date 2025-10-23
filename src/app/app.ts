import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { LazyLoad } from './directives/lazy-load';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet,  LazyLoad],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'Angular Lazy Loading Demo';

  images = Array.from({ length: 10 }).map((_, i) => ({
    url: `https://picsum.photos/800/400?random=${i + 1}`,
  }));
}

