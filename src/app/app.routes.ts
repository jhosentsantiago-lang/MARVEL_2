import { Component } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeComponent } from "./components/home/home.component";
import { BiografiaComponent } from "./components/biografia/biografia.component";
import { HeroesComponent } from "./components/heroes/heroes.component";
import { HojaVidaComponent } from "./components/hoja-vida/hoja-vida.component";
import { CarruselComponent } from "./components/carrusel/carrusel.component";
import { MiFavoritoComponent } from "./components/mi-favorito/mi-favorito.component";
import { HistoriaComponent } from "./components/historia/historia.component";
import { GaleriaComponent } from "./components/galeria/galeria.component";

export const routes: Routes = [
    {path: 'home', component: HomeComponent},
    {path: 'heroes', component: HeroesComponent},
    {path: 'hoja-vida', component: HojaVidaComponent},
    {path: 'carrusel', component: CarruselComponent},
    {path: 'mi-favorito', component: MiFavoritoComponent},
    {path: 'historia', component: HistoriaComponent},
    {path: 'galeria', component: GaleriaComponent},
    {path: '', redirectTo: '/home', pathMatch: 'full'},
    {path: '**', redirectTo: '/home'}
];

export const APP_ROUTING = RouterModule.forRoot(routes);