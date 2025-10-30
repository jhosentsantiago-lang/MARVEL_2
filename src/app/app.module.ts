import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { NabvarComponent } from './components/nabvar/nabvar.component';
import { FooterComponent } from './components/footer/footer.component';
import { HeroesComponent } from './components/heroes/heroes.component';
import { BiografiaComponent } from './components/biografia/biografia.component';
import { HomeComponent } from './components/home/home.component';
import { SobreMiComponent } from './components/sobre-mi/sobre-mi.component';
import { CasaEditorialComponent } from './components/casa-editorial/casa-editorial.component';
import { HojaVidaComponent } from './components/hoja-vida/hoja-vida.component';
import { CarruselComponent } from './components/carrusel/carrusel.component';
import { MiFavoritoComponent } from './components/mi-favorito/mi-favorito.component';
import { HistoriaComponent } from './components/historia/historia.component';
import { GaleriaComponent } from './components/galeria/galeria.component';
import { HeroesServicesComponent } from './components/heroes-services/heroes-services.component';

// Servicios
import { heroesService } from './services/heroes.service';
import { heroes2service } from './services/heroes_2.service';
import { MiFavoritoService } from './services/mifavorito.service';

// Rutas
import { routes } from './app.routes';

@NgModule({
  declarations: [
    AppComponent,
    NabvarComponent,
    FooterComponent,
    HeroesComponent,
    BiografiaComponent,
    HomeComponent,
    SobreMiComponent,
    CasaEditorialComponent,
    MiFavoritoComponent,
    HistoriaComponent,
    HojaVidaComponent,
    CarruselComponent,
    GaleriaComponent,
    HeroesServicesComponent
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes)
  ],
  providers: [
    heroesService,
    heroes2service,
    MiFavoritoService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
