import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-carrusel',
  templateUrl: './carrusel.component.html',
  styleUrls: ['./carrusel.component.css']
})
export class CarruselComponent implements OnInit, OnDestroy {
  private autoSlideInterval: ReturnType<typeof setInterval> | null = null;
  private readonly SLIDE_INTERVAL = 3000; // 3 seconds

  ngOnInit(): void {
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  public startAutoSlide(): void {
    if (!this.autoSlideInterval) {
      this.autoSlideInterval = setInterval(() => {
        const nextButton = document.querySelector('.carousel-control-next') as HTMLElement;
        if (nextButton) {
          nextButton.click();
        }
      }, this.SLIDE_INTERVAL);
    }
  }

  public stopAutoSlide(): void {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
      this.autoSlideInterval = null;
    }
  }
}
