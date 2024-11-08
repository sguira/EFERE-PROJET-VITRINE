import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './composant/header/header.component';
import { AccueilComponent } from './component/accueil/accueil.component';
import { HeaderCarouselComponent } from './component/header-carousel/header-carousel.component';
import { ContactComponent } from './component/contact/contact.component';
import { AproposComponent } from './component/apropos/apropos.component';
import { ConnexionComponent } from './component/connexion/connexion.component';
import { FaqComponent } from './component/faq/faq.component';
import {MatExpansionModule} from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { HTTP_INTERCEPTORS, HttpClientModule, HttpRequest } from '@angular/common/http';
import { LoadingInterceptorInterceptor } from './loading-interceptor.interceptor';
import { LoadingComponent } from './widget/loading/loading.component';
import { FooterComponent } from './component/footer/footer.component';
import { ScrollAnimationDirective } from './scroll-animation.directive';


@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    AccueilComponent,
    HeaderCarouselComponent,
    ContactComponent,
    AproposComponent,
    ConnexionComponent,
    FaqComponent,
    LoadingComponent,
    FooterComponent,
    ScrollAnimationDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatExpansionModule,
    MatIconModule,
    MatListModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [
    {
      provide:HTTP_INTERCEPTORS,useClass:LoadingInterceptorInterceptor,multi:true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
