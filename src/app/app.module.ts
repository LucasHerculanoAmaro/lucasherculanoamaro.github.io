import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MenuComponent } from './components/menu/menu.component';
import { FooterComponent } from './components/footer/footer.component';
import { IntroductionComponent } from './pages/introduction/introduction.component';
import { ProfessionalComponent } from './pages/professional/professional.component';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [
    AppComponent,

    MenuComponent,
    FooterComponent,

    IntroductionComponent,
    ProfessionalComponent
  ],
  imports: [
    CommonModule,
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
  //    {
  //    provide: LocationStrategy,
  //    useClass: HashLocationStrategy
  //  }
  //   // provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
