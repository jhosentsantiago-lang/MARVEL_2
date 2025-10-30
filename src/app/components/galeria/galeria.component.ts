import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-galeria',
  templateUrl: './galeria.component.html',
  styleUrls: ['./galeria.component.css']
})
export class GaleriaComponent implements OnInit {
  fanArts = [
    {
      titulo: 'Iron Man',
      imagen: '../../../assets/img/iron.jpg',
      artista: 'Marvel Studios',
      descripcion: 'El inicio de todo'
    },
    {
      titulo: 'Thor',
      imagen: '../../../assets/img/thor.jpg',
      artista: 'Marvel Studios',
      descripcion: 'El dios del trueno'
    },
    {
      titulo: 'Capitán América',
      imagen: '../../../assets/img/cap.jpg',
      artista: 'Marvel Studios',
      descripcion: 'El primer vengador'
    },
    {
      titulo: 'Hulk',
      imagen: '../../../assets/img/verde.jpg',
      artista: 'Marvel Studios',
      descripcion: 'El más fuerte'
    },
    {
      titulo: 'Spider-Man',
      imagen: '../../../assets/img/araña.jpg',
      artista: 'Marvel Studios',
      descripcion: 'Tu amigable vecino Spider-Man'
    },
    {
      titulo: 'Doctor Strange',
      imagen: '../../../assets/img/dr.jpg',
      artista: 'Marvel Studios',
      descripcion: 'El Hechicero Supremo'
    },
    {
      titulo: 'Wanda Maximoff',
      imagen: '../../../assets/img/wanda.jpg',
      artista: 'Marvel Studios',
      descripcion: 'La Bruja Escarlata'
    },
    {
      titulo: 'Deadpool',
      imagen: '../../../assets/img/pool.jpg',
      artista: 'Marvel Studios',
      descripcion: 'El mercenario bocazas'
    },
    {
      titulo: 'Black Panther',
      imagen: '../../../assets/img/panther.jpg',
      artista: 'Marvel Studios',
      descripcion: 'Wakanda Forever'
    },
    {
      titulo: 'Captain Marvel',
      imagen: '../../../assets/img/captain.jpg',
      artista: 'Marvel Studios',
      descripcion: 'La heroína más poderosa'
    },
    {
      titulo: 'Ant-Man',
      imagen: '../../../assets/img/ant.jpg',
      artista: 'Marvel Studios',
      descripcion: 'El héroe cuántico'
    },
    {
      titulo: 'Black Widow',
      imagen: '../../../assets/img/black-widow.jpg',
      artista: 'Marvel Studios',
      descripcion: 'La espía legendaria'
    }
  ];

  selectedImage: any = null;
  isModalOpen = false;

  constructor() { }

  ngOnInit(): void {
    // Inicialización del componente
  }

  showImage(image: any): void {
    this.selectedImage = image;
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    setTimeout(() => this.selectedImage = null, 300);
  }
}
