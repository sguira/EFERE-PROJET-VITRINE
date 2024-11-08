import { AfterViewInit, Component, ElementRef, OnInit } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LoadingService } from './services/loading.service';

gsap.registerPlugin(ScrollTrigger)

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit,AfterViewInit {
  title = 'app-efferay-vitrine';

  

  constructor(private el:ElementRef,private loadingService:LoadingService){

  }

  ngOnInit(): void {

  }
  ngAfterViewInit(): void {
      this.setupAnimation();
  }

  setupAnimation() {
    const elements = this.el.nativeElement.querySelectorAll('.animate');

    elements.forEach((element: any) => {
      gsap.fromTo(element, {
        opacity: 0,
        y: 50,
      }, {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: element,
          start: 'top center',
          end: 'bottom center',
          toggleActions: 'play none none reverse'
        }
      });
    });
  }

}
