import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  private themes: string[] = ['secondary', 'principal'];
  private currentThemeIndex: number = 0;
  private currentThemeSubject = new BehaviorSubject<string>('secondary');

  currentTheme$ = this.currentThemeSubject.asObservable();

  constructor() {
    if (this.isBrowser()) {

      // Recupera o tema salvo no localStorage
      const savedThemeIndex = localStorage.getItem('selectedThemeIndex');
      
      this.currentThemeIndex = savedThemeIndex !== null 
        ? parseInt(savedThemeIndex, 10) 
        : 0;
      
      if (
        isNaN(this.currentThemeIndex) ||
        this.currentThemeIndex < 0 ||
        this.currentThemeIndex >= this.themes.length
      ) {
        this.currentThemeIndex = 0;
      }

      this.applyTheme(this.currentThemeIndex);
    }
  }

  applyTheme(themeIndex: number): void {
    if (this.isBrowser()) {
      this.currentThemeIndex = themeIndex;

      const theme = this.themes[themeIndex];
      
      document.body.className = theme;

      localStorage.setItem(
        'selectedThemeIndex', 
        themeIndex.toString()
      );

      this.currentThemeSubject.next(theme);
    }
  }

  cycleThemes(): void {

    this.currentThemeIndex = 
      (this.currentThemeIndex + 1) % this.themes.length;
    
    this.applyTheme(this.currentThemeIndex);

  }

  private isBrowser(): boolean {

    return typeof window !== 'undefined' && 
      typeof localStorage !== 'undefined';

  }

  getCurrentThemeIndex(): number {

    return this.currentThemeIndex;

  }

  getCurrentTheme(): string {

    return this.themes[this.currentThemeIndex];

  }
}