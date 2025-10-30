import { Component, OnInit } from '@angular/core';
import { MiFavoritoService, DeadpoolInfo } from '../../services/mifavorito.service';

@Component({
  selector: 'app-mi-favorito',
  templateUrl: './mi-favorito.component.html',
  styleUrls: ['./mi-favorito.component.css']
})
export class MiFavoritoComponent implements OnInit {
  deadpoolData: DeadpoolInfo;

  constructor(private miFavoritoService: MiFavoritoService) {
    this.deadpoolData = this.miFavoritoService.getDeadpoolInfo();
  }

  ngOnInit(): void {
    console.log('Información de Deadpool cargada:', this.deadpoolData);
  }
}