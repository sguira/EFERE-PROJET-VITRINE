import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccueilComponent } from './component/accueil/accueil.component';
import { ContactComponent } from './component/contact/contact.component';
import { AproposComponent } from './component/apropos/apropos.component';
import { ConnexionComponent } from './component/connexion/connexion.component';
import { FaqComponent } from './component/faq/faq.component';

const routes: Routes = [
  {
    path:'',
    component:AccueilComponent
  },
  {
    path:'contact',
    component:ContactComponent
  },
  {
    path:'apropos',
    component:AproposComponent
  },
  {
    path:'connexion',
    component:ConnexionComponent
  },
  {
    path:'faq',
    component:FaqComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
