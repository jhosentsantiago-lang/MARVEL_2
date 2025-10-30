import { Component, OnInit } from '@angular/core';

interface MarvelPhase {
  phase: string;
  year: string;
  title: string;
  description: string;
  image: string;
  keyEvents: string[];
  mainHeroes: string[];
}

@Component({
  selector: 'app-historia',
  templateUrl: './historia.component.html',
  styleUrls: ['./historia.component.css']
})
export class HistoriaComponent implements OnInit {
  currentPhase = 0;
  selectedPhase: MarvelPhase | null = null;

  marvelPhases: MarvelPhase[] = [
    {
      phase: "Fase 1",
      year: "2008-2012",
      title: "Los Vengadores Originales",
      description: "El nacimiento del UCM y la formación de los Vengadores",
      image: "../../../assets/img/vengadores2.png",
      keyEvents: ["Creación de Iron Man", "Despertar del Capitán América", "Llegada de Thor", "Primera batalla de Nueva York"],
      mainHeroes: ["Iron Man", "Capitán América", "Thor", "Hulk", "Black Widow", "Hawkeye"]
    },
    {
      phase: "Fase 2",
      year: "2013-2015",
      title: "La Era de Ultrón",
      description: "La expansión del universo y nuevas amenazas",
      image: "../../../assets/img/laeradeultron.jpg",
      keyEvents: ["Aparición de Ultrón", "Descubrimiento de las Gemas del Infinito", "Formación de los Guardianes"],
      mainHeroes: ["Star-Lord", "Ant-Man", "Vision", "Scarlet Witch"]
    },
    {
      phase: "Fase 3",
      year: "2016-2019",
      title: "La Saga del Infinito",
      description: "La batalla contra Thanos y el Guantelete del Infinito",
      image: "../../../assets/img/Marvel-infinitysaga.webp",
      keyEvents: ["Guerra Civil", "Llegada de Thanos", "El Chasquido", "La Batalla Final"],
      mainHeroes: ["Doctor Strange", "Black Panther", "Spider-Man", "Captain Marvel"]
    }
  ];

  ngOnInit(): void {
    this.initializePhase();
    this.startParticleEffect();
  }

  initializePhase(): void {
    this.selectedPhase = this.marvelPhases[0];
    this.animatePhaseEntry();
  }

  changePhase(index: number): void {
    this.currentPhase = index;
    this.selectedPhase = this.marvelPhases[index];
    this.animatePhaseEntry();
    this.playTransitionEffect();
  }

  private animatePhaseEntry(): void {
    const elements = document.querySelectorAll('.phase-content');
    elements.forEach(el => {
      el.classList.add('animate-entry');
      setTimeout(() => el.classList.remove('animate-entry'), 1000);
    });
  }

  private startParticleEffect(): void {
    const container = document.querySelector('.historia-container');
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.className = 'marvel-particle';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${Math.random() * 5}s`;
      container?.appendChild(particle);
    }
  }

  private playTransitionEffect(): void {
    const overlay = document.createElement('div');
    overlay.className = 'phase-transition';
    document.body.appendChild(overlay);
    setTimeout(() => overlay.remove(), 1000);
  }
}