import { Component, OnInit } from '@angular/core';
import { heroes2service, Heroes2 } from 'src/app/services/heroes_2.service';

@Component({
  selector: 'app-heroes-services',
  templateUrl: './heroes-services.component.html',
  styleUrls: ['./heroes-services.component.css']
})
export class HeroesServicesComponent implements OnInit {

   heroes2: Heroes2[] = [];
  constructor(private _heroes2service: heroes2service) { }

  ngOnInit(): void {
      this.heroes2 = this._heroes2service.getheroes2();
  }

}
