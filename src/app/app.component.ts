import { Component } from '@angular/core';
import { ThemeService } from './service/theme.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrl: './app.component.css',
    standalone: false
})
export class AppComponent {
  title = 'LucasHerculanoAmaro';

  constructor( private themeService : ThemeService) {}

}