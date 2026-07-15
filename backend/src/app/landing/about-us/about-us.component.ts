import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { FadeInDirective } from '../fade-in.directive';

@Component({
  selector: 'app-about-us',
  imports: [CommonModule, FadeInDirective],
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss']
})
export class AboutUsComponent implements OnInit, OnDestroy {
  // Navbar states
  isMenuOpen: boolean = false;
  isHidden: boolean = false;
  private lastScrollTop: number = 0;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    public router: Router
  ) {}

  activeItemIndex: number = 0;
  private carouselInterval: any;

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.classList.add('landing-active');
      window.scrollTo(0, 0);
      window.addEventListener('scroll', this.onWindowScroll, true);

      // Start sequential carousel loop
      this.carouselInterval = setInterval(() => {
        this.activeItemIndex = (this.activeItemIndex + 1) % 3;
      }, 3000);
    }
  }

  setActiveItem(index: number): void {
    this.activeItemIndex = index;
    if (isPlatformBrowser(this.platformId)) {
      if (this.carouselInterval) {
        clearInterval(this.carouselInterval);
      }
      this.carouselInterval = setInterval(() => {
        this.activeItemIndex = (this.activeItemIndex + 1) % 3;
      }, 3000);
    }
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.classList.remove('landing-active');
      window.removeEventListener('scroll', this.onWindowScroll, true);
    }
    if (this.carouselInterval) {
      clearInterval(this.carouselInterval);
    }
  }

  // Scroll listener for navbar hide/show
  onWindowScroll = (): void => {
    if (!isPlatformBrowser(this.platformId)) return;
    const currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (currentScrollTop > this.lastScrollTop) {
      this.isHidden = true;
    } else {
      this.isHidden = false;
    }
    this.lastScrollTop = currentScrollTop <= 0 ? 0 : currentScrollTop;
  };

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  navigateToLandingSection(tabIndex: number, sectionId: string): void {
    this.isMenuOpen = false;
    let routePath = '/';
    if (tabIndex === 1) routePath = '/product';
    else if (tabIndex === 2) routePath = '/pricing';
    else if (tabIndex === 3) routePath = '/workflow';
    else if (tabIndex === 4) routePath = '/security';
    else if (tabIndex === 5) routePath = '/sitemap';
    else if (tabIndex === 6) routePath = '/integrations';
    else if (tabIndex === 7) routePath = '/contact';

    this.router.navigate([routePath]).then(() => {
      if (isPlatformBrowser(this.platformId)) {
        setTimeout(() => {
          if (tabIndex === 3 || tabIndex === 4 || tabIndex === 5 || tabIndex === 6 || tabIndex === 7 || sectionId === 'top') {
            window.scrollTo(0, 0);
          } else {
            const el = document.getElementById(sectionId);
            if (el) {
              const yOffset = -80;
              const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
              window.scrollTo(0, y);
            } else {
              window.scrollTo(0, 0);
            }
          }
        }, 100);
      }
    });
  }
}
