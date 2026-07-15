import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FadeInDirective } from '../fade-in.directive';

@Component({
  selector: 'app-help-center',
  imports: [CommonModule, FormsModule, FadeInDirective],
  templateUrl: './help-center.component.html',
  styleUrls: ['./help-center.component.scss']
})
export class HelpCenterComponent implements OnInit, OnDestroy {
  // Search state
  searchQuery: string = '';
  quickTags: string[] = ['Billing', 'Data sources', 'Restoring content', 'Adding members'];

  // Raise Ticket Modal State
  isTicketModalOpen: boolean = false;
  ticketSubmitted: boolean = false;
  generatedTicketId: string = '';

  // Ticket Form Models
  ticketName: string = '';
  ticketEmail: string = '';
  ticketCategory: string = 'Technical Issue';
  ticketSubject: string = '';
  ticketDescription: string = '';
  ticketFile: File | null = null;
  ticketFileName: string = '';

  // Navbar states
  isMenuOpen: boolean = false;
  isHidden: boolean = false;
  private lastScrollTop: number = 0;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    public router: Router
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.classList.add('landing-active');
      window.scrollTo(0, 0);
      window.addEventListener('scroll', this.onWindowScroll, true);
    }
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.classList.remove('landing-active');
      window.removeEventListener('scroll', this.onWindowScroll, true);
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

  // Tags click logic
  selectTag(tag: string): void {
    this.searchQuery = tag;
  }

  // Modal open/close actions
  openTicketModal(): void {
    this.isTicketModalOpen = true;
    this.ticketSubmitted = false;
    this.resetTicketFields();
  }

  closeTicketModal(): void {
    this.isTicketModalOpen = false;
  }

  // File selected handler
  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.ticketFile = file;
      this.ticketFileName = file.name;
    } else {
      this.ticketFile = null;
      this.ticketFileName = '';
    }
  }

  // Submit support ticket
  submitTicket(): void {
    if (!this.ticketName || !this.ticketEmail || !this.ticketSubject || !this.ticketDescription) {
      return;
    }
    // Generate a random ticket ID like XINSP-48392
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    this.generatedTicketId = `XINSP-${randomNum}`;
    this.ticketSubmitted = true;
  }

  // Reset form fields
  resetTicketFields(): void {
    this.ticketName = '';
    this.ticketEmail = '';
    this.ticketCategory = 'Technical Issue';
    this.ticketSubject = '';
    this.ticketDescription = '';
    this.ticketFile = null;
    this.ticketFileName = '';
  }

  // Navigation helpers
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

  navigateToBlog(articleId?: number): void {
    if (articleId) {
      this.router.navigate(['/blog'], { queryParams: { article: articleId } });
    } else {
      this.router.navigate(['/blog']);
    }
  }
}
