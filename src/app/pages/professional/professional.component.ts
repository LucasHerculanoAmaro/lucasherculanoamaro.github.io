import { Component } from '@angular/core';
import { ThemeService } from '../../service/theme.service';

@Component({
    selector: 'app-professional',
    templateUrl: './professional.component.html',
    styleUrl: './professional.component.css',
    standalone: false
})
export class ProfessionalComponent {

  
  currentTheme$;

  constructor(private themeService : ThemeService) {
    this.currentTheme$ = this.themeService.currentTheme$
  }

}
