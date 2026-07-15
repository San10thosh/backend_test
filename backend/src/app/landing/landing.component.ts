import { Component, HostListener, OnInit, Inject, PLATFORM_ID, ChangeDetectorRef, ElementRef, ViewChild, ViewChildren, QueryList, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { FadeInDirective } from './fade-in.directive';
import { PricingLandingComponent } from './pricing-landing/pricing-landing.component';
import { ContactUsComponent } from './contact-us/contact-us.component';

interface FaqItem { question: string; answer: string; isOpen: boolean; }
interface PricingPlan { name: string; role: string; description: string; monthlyPrice: number; yearlyPrice: number; displayPrice: number; cssClass: string; btnClass?: string; }
export interface FlowStep { id: number; title: string; description: string[]; }
export type TeamType = 'field' | 'admin';

@Component({
  selector: 'app-landing',
  imports: [CommonModule, FadeInDirective, PricingLandingComponent, ContactUsComponent],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss'],
})
export class Landing implements OnInit, AfterViewInit, OnDestroy {
  activeSection: string = 'top';
  activeIntegrationIndex: number = 0;
  lastWheelTime: number = 0;
  activeGlowIndex: number = 0;
  private glowIntervalId: any;

  integrations: any[] = [
    {
      id: 0,
      name: 'Payments',
      theme: 'theme-blue',
      icon: `<svg viewBox="0 0 512 512" fill="none" class="roadmap-card-svg"><path d="M410.8 64H270.5L101.2 312.4h117.8L410.8 64z" fill="#0029FF"/><path d="M272.5 312.4H132.2L64 412.8h117.8l90.7-100.4z" fill="#00F0FF"/></svg>`,
      primaryFeature: {
        title: 'Razorpay SDK',
        desc: 'Direct integration of client-side checkout scripts, launching a secure overlay checkout widget for license purchases.'
      },
      secondaryFeatures: [
        { title: 'Order Verification', desc: 'Verifies transaction hashes, payment IDs, and signatures to confirm successful billing.' },
        { title: 'Automated Receipts', desc: 'Generates downloadable customer invoice sheets immediately after payment approval.' }
      ],
      visualIcon: `<svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;padding:40px;box-sizing:border-box;"><path d="M410.8 64H270.5L101.2 312.4h117.8L410.8 64z" fill="#0029FF"/><path d="M272.5 312.4H132.2L64 412.8h117.8l90.7-100.4z" fill="#00F0FF"/></svg>`
    },
    {
      id: 1,
      name: 'Cloud & Security',
      theme: 'theme-purple',
      icon: `<svg viewBox="0 0 50 30" fill="none" xmlns="http://www.w3.org/2000/svg" class="roadmap-card-svg" style="width: 32px; height: 20px;"><path d="M14.07 19.35c.613-.315.845-.545.845-1.01 0-.61-.545-1.01-1.63-1.01-1.488 0-2.92.818-3.864 1.92a7.1 7.1 0 0 0-.54.78c1.32.236 3.803-.18 5.19-.68z" fill="#ff9900"/><path d="M29.9 21.36c-4.8 3.56-11.83 5.4-15.16 5.4a.276.276 0 0 1-.278-.266c-.015-.224.288-.636.565-.923 1.79-1.85 4.61-3.23 8.35-4.14 3.738-.9 7.84-.78 10.97.35 1.58.57 2.5 1.23 2.15 1.91a2.82 2.82 0 0 1-6.6.7z" fill="#ff9900"/><path d="M7.7 13h1.8l-3.3-8.8H4.4L1.1 13h1.8l.8-2.2h3.2l.8 2.2zm-2.4-3.8L6.5 7l1.2 3.2H5.3z" fill="currentColor"/><path d="M12.2 13.1c1.2 0 2.2-.6 2.7-1.4v1.3h1.7V8.5c0-1.8-1.1-2.7-3.1-2.7-1.6 0-2.8.6-3.4 1.4l1.1.9c.4-.5 1.1-.8 2.2-.8.9 0 1.5.4 1.5 1.2v.7l-2.4.2c-1.9.2-3.1 1-3.1 2.3 0 1.2 1 2 2.8 2zm1-1.4c-.9 0-1.5-.3-1.5-.9 0-.5.5-.8 1.4-.9l1.8-.2v.9c-.4.7-1.1.7-1.7.7z" fill="currentColor"/><path d="M22.5 11.2c-.4-.2-.9-.4-1.5-.4-.7 0-1.1.3-1.1.7 0 .4.4.6 1.4.9 1.4.4 2.1 1 2.1 2.2 0 1.4-1.2 2.2-3 2.2-1.3 0-2.3-.4-2.9-1l1.1-1.2c.4.5 1.2.8 1.9.8.7 0 1.1-.3 1.1-.7 0-.4-.3-.6-1.3-.9-1.5-.4-2.2-1-2.2-2.2 0-1.4 1.1-2.2 2.9-2.2.9 0 1.8.3 2.4.7l-1 1.4z" fill="currentColor"/></svg>`,
      primaryFeature: {
        title: 'AWS & Cognito',
        desc: 'Enterprise-grade infrastructure ensuring your inspection assets are secure, scalable, and always accessible across any device or location.'
      },
      secondaryFeatures: [
        { title: 'JWT Auth', desc: 'Secure stateless session management with MFA support.' },
        { title: 'S3 Storage', desc: 'Temporary secure access for high-res media uploads.' }
      ],
      visualIcon: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;padding:20px;box-sizing:border-box;"><path d="M28.15 64.5c1.22-.63 1.69-1.09 1.69-2.02 0-1.22-1.09-2.02-3.26-2.02-2.976 0-5.84 1.636-7.728 3.84a14.2 14.2 0 0 0-1.08 1.56c2.64.472 7.606-.36 10.38-1.36z" fill="#ff9900"/><path d="M59.8 68.52c-9.6 7.12-23.66 10.8-30.32 10.8a.552.552 0 0 1-.556-.532c-.03-.448.576-1.272 1.13-1.846 3.58-3.7 9.22-6.46 16.7-8.28 7.476-1.8 15.68-1.56 21.94.7 3.16 1.14 5 2.46 4.3 3.82a5.64 5.64 0 0 1-13.2 1.4z" fill="#ff9900"/><path d="M15.4 52h3.6L12.4 34.4h-2.4L3.4 52h3.6l1.6-4.4h6.4l1.6 4.4zm-4.8-7.6L13 40l2.4 6.4H10.6z" fill="currentColor"/><path d="M24.4 52.2c2.4 0 4.4-1.2 5.4-2.8v2.6h3.4V43c0-3.6-2.2-5.4-6.2-5.4-3.2 0-5.6 1.2-6.8 2.8l2.2 1.8c.8-1 2.2-1.6 4.4-1.6 1.8 0 3 .8 3 2.4v1.4l-4.8.4c-3.8.4-6.2 2-6.2 4.6 0 2.4 2 4 5.6 4zm2-2.8c-1.8 0-3-.6-3-1.8 0-1 1-1.6 2.8-1.8l3.6-.4v1.8c-.8 1.4-2 2.2-3.4 2.2z" fill="currentColor"/><path d="M45 48.4c-.8-.4-1.8-.8-3-.8-1.4 0-2.2.6-2.2 1.4 0 .8.8 1.2 2.8 1.8 2.8.8 4.2 2 4.2 4.4 0 2.8-2.4 4.4-6 4.4-2.6 0-4.6-.8-5.8-2l2.2-2.4c.8 1 2.4 1.6 3.8 1.6 1.4 0 2.2-.6 2.2-1.4 0-.8-.6-1.2-2.6-1.8-3-.8-4.4-2-4.4-4.4 0-2.8 2.2-4.4 5.8-4.4 1.8 0 3.6.6 4.8 1.4l-2 2.8z" fill="currentColor"/></svg>`
    },
    {
      id: 2,
      name: 'Report Exporters',
      theme: 'theme-red',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="roadmap-card-svg" style="color: #dc2626;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><rect x="7" y="12" width="10" height="6" rx="1" fill="#dc2626" stroke="none" /><text x="8.2" y="16.8" font-size="4" font-weight="900" fill="#ffffff" font-family="'Inter', sans-serif">PDF</text></svg>`,
      primaryFeature: {
        title: 'jsPDF & html2pdf.js',
        desc: 'Local generation of dynamic HTML layouts into print-ready A4 PDF reports, complete with image compression.'
      },
      secondaryFeatures: [
        { title: 'XLSX Spreadsheet', desc: 'Compiles bulk data collections into clean Excel files for quick compliance audits and logs.' },
        { title: 'Asset Compression', desc: 'Optimizes layout image attachments to reduce file size without losing evidence clarity.' }
      ],
      visualIcon: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;padding:20px;box-sizing:border-box;"><path d="M30 10H70L85 25V90H30V10Z" stroke="#dc2626" stroke-width="4" fill="rgba(220,38,38,0.03)"/><path d="M70 10V25H85" stroke="#dc2626" stroke-width="4"/><rect x="40" y="45" width="40" height="25" rx="4" fill="#dc2626" stroke="none"/><text x="47" y="63" font-size="14" font-weight="900" fill="#ffffff" font-family="'Inter', sans-serif">PDF</text></svg>`
    },
    {
      id: 3,
      name: 'Offline Database',
      theme: 'theme-green',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="roadmap-card-svg" style="color: #16a34a;"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" /><path d="M3 8.5c0 1.66 4 3 9 3s9-1.34 9-3" /><path d="M3 15.5c0 1.66 4 3 9 3s9-1.34 9-3" /></svg>`,
      primaryFeature: {
        title: 'IndexedDB Storage',
        desc: 'Browser-based structured storage hosting all checklist templates, local building checks, and signature fields offline.'
      },
      secondaryFeatures: [
        { title: 'Loss Prevention', desc: 'Instantly checkpoints inspector progress, securing data from session refreshes or shutdown.' },
        { title: 'Auto Re-Sync', desc: 'Background sync worker that uploads local reports to server databases upon internet recovery.' }
      ],
      visualIcon: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;padding:15px;box-sizing:border-box;"><ellipse cx="50" cy="22" rx="30" ry="10" stroke="#16a34a" stroke-width="4.5" fill="rgba(22,163,74,0.03)"/><path d="M20 22v18c0 5.5 13.5 10 30 10s30-4.5 30-10V22" stroke="#16a34a" stroke-width="4.5"/><path d="M20 40v18c0 5.5 13.5 10 30 10s30-4.5 30-10V40" stroke="#16a34a" stroke-width="4.5"/><path d="M20 58v18c0 5.5 13.5 10 30 10s30-4.5 30-10V58" stroke="#16a34a" stroke-width="4.5"/></svg>`
    },
    {
      id: 4,
      name: 'Data Visualization',
      theme: 'theme-orange',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="roadmap-card-svg" style="color: #ea580c;"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><line x1="9" y1="9" x2="9" y2="17" /><line x1="15" y1="13" x2="15" y2="17" /><line x1="12" y1="6" x2="12" y2="17" /></svg>`,
      primaryFeature: {
        title: 'Chart.js Analytics',
        desc: 'Interactive line graphs and completion bar charts on the inspector workspace tracking safety checks and pass rates.'
      },
      secondaryFeatures: [
        { title: 'FullCalendar Maps', desc: 'Renders scheduled inspections, active timelines, and appointment cards in dynamic monthly grids.' },
        { title: 'Live KPI Metrics', desc: 'Displays real-time counts of pending audits, device calibration states, and overall compliance scores.' }
      ],
      visualIcon: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;padding:15px;box-sizing:border-box;"><rect x="15" y="15" width="70" height="70" rx="10" stroke="#ea580c" stroke-width="4.5" fill="rgba(234,88,12,0.03)"/><line x1="38" y1="35" x2="38" y2="65" stroke="#ea580c" stroke-width="5" stroke-linecap="round"/><line x1="62" y1="45" x2="62" y2="65" stroke="#ea580c" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="25" x2="50" y2="65" stroke="#ea580c" stroke-width="5" stroke-linecap="round"/><path d="M25 65h50" stroke="#ea580c" stroke-width="4.5" stroke-linecap="round"/></svg>`
    }
  ];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private cdr: ChangeDetectorRef,
    public router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.classList.add('landing-active');
      this.runNumberAnimation();

      // Auto-revolve active glow index for integrations page every 2.5 seconds
      this.glowIntervalId = setInterval(() => {
        this.activeGlowIndex = (this.activeGlowIndex + 1) % 6;
        this.cdr.detectChanges();
      }, 2500);
    } else {
      this.setPricesWithoutAnimation();
    }

    this.updateTabFromUrl();

    if (isPlatformBrowser(this.platformId)) {
      this.router.events.subscribe(() => {
        this.updateTabFromUrl();
      });
    }
  }

  updateTabFromUrl() {
    if (!isPlatformBrowser(this.platformId)) return;
    const url = this.router.url.split('?')[0];
    let targetTab = 0;
    if (url.includes('/product')) {
      targetTab = 1;
    } else if (url.includes('/pricing')) {
      targetTab = 2;
    } else if (url.includes('/workflow')) {
      targetTab = 3;
    } else if (url.includes('/security')) {
      targetTab = 4;
    } else if (url.includes('/sitemap')) {
      targetTab = 5;
    } else if (url.includes('/integrations')) {
      targetTab = 6;
    } else if (url.includes('/contact')) {
      targetTab = 7;
    } else {
      const params = this.route.snapshot.queryParams;
      if (params['tab'] !== undefined) {
        targetTab = parseInt(params['tab'], 10);
      }
    }
    
    // Always force scroll to top on url update to ensure new views start from top
    const htmlEl = document.documentElement;
    const origSnap = htmlEl.style.scrollSnapType;
    htmlEl.style.scrollSnapType = 'none';
    window.scrollTo(0, 0);
    setTimeout(() => {
      htmlEl.style.scrollSnapType = origSnap;
    }, 150);

    if (this.activeTabIndex !== targetTab) {
      this.activeTabIndex = targetTab;
      if (targetTab === 6) {
        this.activeIntegrationIndex = 0;
      }
      this.cdr.detectChanges();
    }
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.classList.remove('landing-active');
    }
    if (this.glowIntervalId) {
      clearInterval(this.glowIntervalId);
    }
  }

  ngAfterViewInit() {
    this.detectActiveStep();
  }
  activeTabIndex: number = 0;
  activeDashboardTab: number = 0;
  // ==========================================
  // NAVBAR LOGIC
  // ==========================================
  isMenuOpen = false;
  isHidden = false;
  private lastScrollTop = 0;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const currentScrollTop =
      window.pageYOffset || document.documentElement.scrollTop;
    if (currentScrollTop > this.lastScrollTop) {
      this.isHidden = true;
    } else {
      this.isHidden = false;
    }
    this.lastScrollTop = currentScrollTop <= 0 ? 0 : currentScrollTop;

    // Auto-detect active section on scroll
    this.detectSection();
  }

  detectSection() {
    if (!isPlatformBrowser(this.platformId)) return;
    const sections = ['top', 'workflow', 'pricing'];
    const scrollPosition = window.pageYOffset + 150;

    for (const section of sections) {
      const el = document.getElementById(
        section === 'top' ? 'videoSection' : section,
      );
      if (el) {
        const top = el.getBoundingClientRect().top + window.pageYOffset;
        const bottom = top + el.offsetHeight;
        if (scrollPosition >= top && scrollPosition < bottom) {
          this.activeSection = section;
          return;
        }
      }
    }
    if (window.pageYOffset < 300) this.activeSection = 'top';
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  scrollToSection(sectionId: string) {
    this.isMenuOpen = false;
    this.activeSection = sectionId;

    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  navigateToTabAndScroll(tabIndex: number, sectionId: string) {
    let routePath = '/';
    if (tabIndex === 1) routePath = '/product';
    else if (tabIndex === 2) routePath = '/pricing';
    else if (tabIndex === 3) routePath = '/workflow';
    else if (tabIndex === 4) routePath = '/security';
    else if (tabIndex === 5) routePath = '/sitemap';
    else if (tabIndex === 6) routePath = '/integrations';
    else if (tabIndex === 7) routePath = '/contact';

    this.router.navigate([routePath]).then(() => {
      this.activeTabIndex = tabIndex;
      this.cdr.detectChanges();
      
      if (isPlatformBrowser(this.platformId)) {
        const htmlEl = document.documentElement;
        const originalSnapType = htmlEl.style.scrollSnapType;
        const originalScrollBehavior = htmlEl.style.scrollBehavior;
        
        // Temporarily disable scroll snapping and smooth behavior to prevent browser scroll hijacking
        htmlEl.style.scrollSnapType = 'none';
        htmlEl.style.scrollBehavior = 'auto';
        
        setTimeout(() => {
          // Force scroll to top of window for Workflow (3), Security (4), Sitemap (5), Integrations (6), Contact (7) or if top section is specified
          if (tabIndex === 3 || tabIndex === 4 || tabIndex === 5 || tabIndex === 6 || tabIndex === 7 || sectionId === 'top') {
            window.scrollTo(0, 0);
          } else {
            // Scroll to specific section
            const el = document.getElementById(sectionId);
            if (el) {
              const yOffset = -80;
              const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
              window.scrollTo(0, y);
            } else {
              window.scrollTo(0, 0);
            }
          }

          // Reset the workflow step container to Step 1 if navigating to Tab 3 (Workflow)
          if (tabIndex === 3 && this.scrollContainer) {
            this.scrollContainer.nativeElement.scrollTop = 0;
            this.detectActiveStep();
          }

          // Restore scroll snap/behavior after browser finishes relocating
          setTimeout(() => {
            htmlEl.style.scrollSnapType = originalSnapType;
            htmlEl.style.scrollBehavior = originalScrollBehavior;
          }, 150);
        }, 50);
      }
    });
  }

  // ==========================================
  // HERO & VIDEO LOGIC
  // ==========================================
  // scrollToVideo() {
  //   const section = document.getElementById('videoSection');

  //   if (section) {
  //     const yOffset = -1000; // adjust based on navbar height
  //     const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;

  //     window.scrollTo({
  //       top: y,
  //       behavior: 'smooth'
  //     });
  //   }
  // }

  playVideo = false;
  play() {
    this.playVideo = true;
  }

  // ==========================================
  // DIGITAL INSPECTION LOGIC
  // ==========================================
  features: string[] = [
    'Digital inspection checklists and workflows',
    'Real-time reporting with photo evidence',
    'Automated compliance tracking and audit readiness',
  ];

  // ==========================================
  // COMPLIANCE SECTION LOGIC
  // ==========================================
  workflowPoints = [
    'Real-time tracking at a glance',
    'Automated scheduled reminders',
    'Instant critical issue escalation',
  ];
  reportItems = [
    { label: 'Equipment Inspected', completed: true },
    { label: 'Equipment Inspected', completed: true },
    { label: 'Task Completed', completed: false },
  ];
  checklistItems = [
    { label: 'Update Hours', completed: true },
    { label: 'Test Controls', completed: true },
    { label: 'Seek Approval', completed: false },
  ];

  // ==========================================
  // PRICING LOGIC
  // ==========================================
  billingCycle: 'monthly' | 'yearly' = 'monthly';
  plans: PricingPlan[] = [
    {
      name: 'Base',
      role: 'Individual professionals (<500 clients)',
      description:
        'The perfect match for starting professionals with a smaller clientele.',
      monthlyPrice: 999,
      yearlyPrice: 899,
      displayPrice: 0,
      cssClass: 'bg-card-1',
    },
    {
      name: 'Plus',
      role: 'Growing teams & Smaller agencies',
      description:
        'For professionals who have many hours and a large customer database.',
      monthlyPrice: 1499,
      yearlyPrice: 1299,
      displayPrice: 0,
      cssClass: 'bg-card-2',
    },
    {
      name: 'Premium',
      role: 'Larger agencies (3+ professionals)',
      description:
        'The ultimate solution for the bigger agencies with a larger clientele.',
      monthlyPrice: 1999,
      yearlyPrice: 1799,
      displayPrice: 0,
      cssClass: 'bg-card-3',
      btnClass: 'btn-premium',
    },
  ];
  pricingFeatures = [
    'Receive unlimited bookings 24/7',
    'Send unlimited mail confirmations',
    'Automated reminders',
    'Client database management',
    'Custom branding',
  ];

  toggleBilling(cycle: 'monthly' | 'yearly') {
    if (this.billingCycle === cycle) return;
    this.billingCycle = cycle;
    if (isPlatformBrowser(this.platformId)) {
      this.runNumberAnimation();
    } else {
      this.setPricesWithoutAnimation();
    }
  }

  runNumberAnimation() {
    const duration = 1000;
    this.plans.forEach((plan) => {
      const targetPrice =
        this.billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
      const startValue = 0;
      plan.displayPrice = 0;
      const startTime = performance.now();
      const animate = (currentTime: number) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        plan.displayPrice = Math.floor(
          startValue + (targetPrice - startValue) * easeOut,
        );
        this.cdr.detectChanges();
        if (progress < 1) requestAnimationFrame(animate);
        else {
          plan.displayPrice = targetPrice;
          this.cdr.detectChanges();
        }
      };
      requestAnimationFrame(animate);
    });
  }

  setPricesWithoutAnimation() {
    this.plans.forEach(
      (plan) =>
        (plan.displayPrice =
          this.billingCycle === 'monthly'
            ? plan.monthlyPrice
            : plan.yearlyPrice),
    );
  }

  // ==========================================
  // TEAM FLOW LOGIC
  // ==========================================
  activeTab: TeamType = 'field';
  activeStepIndex = 0;
  fieldSteps: FlowStep[] = [
    {
      id: 1,
      title: 'Opening Meeting',
      description: [
        'Scope, objectives, and methodology explained.',
        'Roles and responsibilities clarified.',
      ],
    },
    {
      id: 2,
      title: 'Attendance Sheet',
      description: [
        'Names and designations captured.',
        'Digital acknowledgment or signature obtained.',
      ],
    },
    {
      id: 3,
      title: 'Risk Assessment',
      description: [
        'Site conditions and operational risks evaluated.',
        'Risk levels categorized.',
      ],
    },
    {
      id: 4,
      title: 'Audit Points & Observations',
      description: [
        'Evidence such as photos and measurements captured.',
        'Non-conformities documented.',
      ],
    },
    {
      id: 5,
      title: 'Report Generation',
      description: [
        'Findings and scores consolidated.',
        'Final report generated and shared digitally.',
      ],
    },
  ];
  adminSteps: FlowStep[] = [
    {
      id: 1,
      title: 'Approval',
      description: [
        'Inspection data reviewed.',
        'Annotations and inputs verified.',
        'Report approved digitally.',
      ],
    },
    {
      id: 2,
      title: 'Quality Validation',
      description: [
        'Compliance parameters validated.',
        'Defects and SLA adherence reviewed.',
      ],
    },
    {
      id: 3,
      title: 'Stakeholder Review',
      description: [
        'Approved report shared.',
        'Feedback collected.',
        'Action items communicated.',
      ],
    },
    {
      id: 4,
      title: 'Record & Closure',
      description: [
        'Report archived securely.',
        'Audit marked completed.',
        'Historical data retained.',
      ],
    },
  ];
  currentSteps: FlowStep[] = this.fieldSteps;

  @ViewChild('scrollContainer') scrollContainer!: ElementRef;
  @ViewChildren('stepCard') stepCards!: QueryList<ElementRef>;

  switchTab(tab: TeamType) {
    if (this.activeTab === tab) return;
    this.activeTab = tab;
    this.currentSteps = tab === 'field' ? this.fieldSteps : this.adminSteps;
    this.activeStepIndex = 0;
    setTimeout(() => {
      if (isPlatformBrowser(this.platformId) && this.scrollContainer) {
        this.scrollContainer.nativeElement.scrollTop = 0;
        this.detectActiveStep();
      }
    }, 50);
  }

  onScroll() {
    this.detectActiveStep();
  }

  scrollProgress: number = 0;

  onWorkflowScroll(event: Event) {
    const element = event.target as HTMLElement;
    const scrollTop = element.scrollTop;
    const maxScroll = element.scrollHeight - element.clientHeight;
    if (maxScroll > 0) {
      this.scrollProgress = (scrollTop / maxScroll) * 100;
    } else {
      this.scrollProgress = 0;
    }
  }

  detectActiveStep() {
    if (
      !isPlatformBrowser(this.platformId) ||
      !this.scrollContainer ||
      !this.stepCards
    )
      return;
    const container = this.scrollContainer.nativeElement;
    const containerCenter = container.scrollTop + container.clientHeight / 2;
    let closestIndex = 0,
      minDistance = Number.MAX_VALUE;
    this.stepCards.forEach((card, index) => {
      const element = card.nativeElement;
      const cardCenter = element.offsetTop + element.offsetHeight / 2;
      const distance = Math.abs(containerCenter - cardCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });
    if (this.activeStepIndex !== closestIndex)
      this.activeStepIndex = closestIndex;
  }

  scrollToStep(index: number) {
    if (isPlatformBrowser(this.platformId) && this.stepCards) {
      const cardArray = this.stepCards.toArray();
      if (cardArray[index]) {
        cardArray[index].nativeElement.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
          inline: 'nearest',
        });
      }
    }
  }

  // ==========================================
  // FAQ LOGIC
  // ==========================================
  faqs: FaqItem[] = [
    {
      question: 'what can XpressInspect do ?',
        answer: "XpressInspect helps inspection organizations manage inspections end-to-end. From assigning inspection tasks and collecting field data to capturing photos, generating professional reports, tracking inspection status, and maintaining compliance records, everything can be managed through a single platform.",
      isOpen: false,
    },
    {
      question: 'How secure is XpressInspect?',
      answer:
        'Security is our top priority. We use enterprise-grade encryption, are GDPR compliant, and undergo regular security audits to keep your data safe.',
      isOpen: false,
    },
    // {
    //   question: 'Can I integrate XpressInspect with my current tools?',
    //   answer:
    //     'Yes, we offer seamless integrations with major ATS platforms, Slack, Zoom, and Google Calendar to fit right into your existing tech stack.',
    //   isOpen: false,
    // },
    {
      question: 'Does XpressInspect offer a free trial?',
      answer:
        'Yes! We offer a 3 month free trial with limited features. all you need to do is sign up with your email to get started.',
      isOpen: false,
    },
    {
      question: 'Can XpressInspect scale with my business as we grow?',
      answer:
        'Definitely. Whether you are a startup or an enterprise with thousands, our infrastructure scales with you.',
      isOpen: false,
    },
    {
      question: 'Does XpressInspect have a 24x7 support system?',
      answer:
        'Yes we offer a 24x7 email support and a limited window phone call support',
      isOpen: false,
    },
    {
      question: "Does XpressInspect work offline?",
      answer: "Yes. XpressInspect is designed to support field inspections in low-connectivity and offline environments. Inspectors can continue capturing photos, completing inspection checklists, and recording observations without internet access ensuring a seamless inspection workflow.",
      isOpen: false,
    },
  ];

  toggleFaq(index: number) {
    this.faqs[index].isOpen = !this.faqs[index].isOpen;
  }

  login() {
    this.router.navigate(['/login']);
  }

  getStartedMail() {
    if (!isPlatformBrowser(this.platformId)) return;
    const email = 'sales@xpressinspect.com';
    const subject = encodeURIComponent('Request for XpressInspect Free Trial Setup');
    const body = encodeURIComponent(
      `Hello XpressInspect Sales Team,\n\n` +
      `I would like to request a free trial setup for my organization. Below are our details:\n\n` +
      `- Contact Person Name: [Your Name]\n` +
      `- Organization/Company Name: [Your Company]\n` +
      `- Contact Number: [Your Phone]\n` +
      `- Number of Inspectors: [e.g. 5, 10, 50]\n` +
      `- Estimated Inspections Done in a Year: [e.g. 500, 2000, 10000]\n` +
      `- Primary Industry/Use Case: [e.g. Safety, Construction, General Audits]\n\n` +
      `Please let me know the next steps to get our account set up.\n\n` +
      `Best regards,\n` +
      `[Your Name]`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }



  @HostListener('window:wheel', ['$event'])
  onGlobalWheel(event: WheelEvent) {
    if (this.activeTabIndex !== 6) return;

    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const now = Date.now();

    if (event.deltaY > 0) {
      // Scrolling down: transition cards until the last card (4)
      if (this.activeIntegrationIndex < 4) {
        // Keep the page pinned at the top
        if (scrollTop > 0) {
          window.scrollTo(0, 0);
        }
        event.preventDefault();
        
        if (now - this.lastWheelTime >= 650) {
          this.activeIntegrationIndex++;
          this.lastWheelTime = now;
          this.cdr.detectChanges();
        }
      }
    } 
    else if (event.deltaY < 0) {
      // Scrolling up
      if (scrollTop <= 10) {
        if (this.activeIntegrationIndex > 0) {
          event.preventDefault();
          
          if (now - this.lastWheelTime >= 650) {
            this.activeIntegrationIndex--;
            this.lastWheelTime = now;
            this.cdr.detectChanges();
          }
        }
      }
    }
  }
}

