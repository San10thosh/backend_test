import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { FadeInDirective } from '../fade-in.directive';

export interface Reply {
  id: number;
  author: string;
  body: string;
  date: string;
  avatarLetter: string;
}

export interface Discussion {
  id: number;
  title: string;
  body: string;
  category: string;
  author: string;
  views: number;
  replies: Reply[];
  date: string;
  lastReplyTime: string;
  lastReplyAuthor: string;
}

@Component({
  selector: 'app-community',
  imports: [CommonModule, FormsModule, FadeInDirective],
  templateUrl: './community.component.html',
  styleUrls: ['./community.component.scss']
})
export class CommunityComponent implements OnInit {
  // Forums configurations
  searchQuery: string = '';
  selectedCategory: string = 'All';
  categories: string[] = ['All', 'Safety Checklists', 'Compliance & Audits', 'Device Calibration', 'Product Tips & Help', 'Feature Requests'];

  // Navbar states
  isMenuOpen: boolean = false;
  isHidden: boolean = false;
  private lastScrollTop: number = 0;

  // Active states
  discussionsList: Discussion[] = [];
  activeDiscussion: Discussion | null = null;

  // Forms inputs
  newReplyBody: string = '';
  newReplyAuthor: string = '';
  
  isCreateModalOpen: boolean = false;
  newPostTitle: string = '';
  newPostBody: string = '';
  newPostCategory: string = 'Safety Checklists';
  newPostAuthor: string = '';

  defaultDiscussions: Discussion[] = [
    {
      id: 1,
      title: 'How to handle ISO/IEC 17020:2012 checklists in XpressInspect?',
      body: 'I\'m setting up our checklists for an upcoming ISO 17020 compliance audit. Does XpressInspect support mandatory field validation to ensure inspectors don\'t skip critical safety sections during field checks?',
      category: 'Compliance & Audits',
      author: '@audit_manager',
      views: 320,
      date: '2 days ago',
      lastReplyTime: '2 hours ago',
      lastReplyAuthor: '@compliance_guru',
      replies: [
        {
          id: 1,
          author: '@compliance_guru',
          body: 'Yes! You can mark individual checklist fields as mandatory in the Template Builder. If an inspector tries to submit a report with empty fields, the system highlights them and prevents submission.',
          date: '1 day ago',
          avatarLetter: 'C'
        },
        {
          id: 2,
          author: '@xpress_helper',
          body: 'Additionally, you can use conditional logic to show or hide fields depending on previous answers (like pass/fail), ensuring they only fill out what is relevant. This makes inspections much faster for field teams.',
          date: '2 hours ago',
          avatarLetter: 'X'
        }
      ]
    },
    {
      id: 2,
      title: 'Best practices for electrical safety checklists template customization?',
      body: 'We are creating a safety checklist for high-voltage transformers checking. Should we split checklists by asset ID or combine all assets into a single parent checklist?',
      category: 'Safety Checklists',
      author: '@sparky_pPete',
      views: 180,
      date: '4 days ago',
      lastReplyTime: '5 hours ago',
      lastReplyAuthor: '@safety_first',
      replies: [
        {
          id: 1,
          author: '@safety_first',
          body: 'We group ours by asset type. It makes it easier for the field teams to follow the physical layout of the substation, rather than going back and forth in the app.',
          date: '3 days ago',
          avatarLetter: 'S'
        },
        {
          id: 2,
          author: '@inspector_dave',
          body: 'Agreed. Grouping by asset type is better, and you can add a photo requirement field for failing checks to capture visual evidence. XpressInspect supports instant photo attachment.',
          date: '5 hours ago',
          avatarLetter: 'D'
        }
      ]
    },
    {
      id: 3,
      title: 'Syncing pressure gauge calibration parameters offline?',
      body: 'Our inspectors use calibrated sensors in deep shafts with no cell service. Will the calibration thresholds still trigger warning alerts when we are working offline?',
      category: 'Device Calibration',
      author: '@sensor_tech',
      views: 240,
      date: '1 week ago',
      lastReplyTime: '1 day ago',
      lastReplyAuthor: '@field_ops_pro',
      replies: [
        {
          id: 1,
          author: '@field_ops_pro',
          body: 'Yes, calibration limits and checklist validations are saved locally in the device cache (IndexedDB) before going offline, so warnings trigger immediately in real time.',
          date: '3 days ago',
          avatarLetter: 'F'
        },
        {
          id: 2,
          author: '@dev_support',
          body: 'Correct. The warning thresholds are compiled into the offline database schema. When you restore connectivity, all logs sync back to the cloud automatically.',
          date: '1 day ago',
          avatarLetter: 'D'
        }
      ]
    },
    {
      id: 4,
      title: 'Support for automatic PDF report emailing to multiple client addresses?',
      body: 'Currently, we manually email the generated PDF to different client representatives. Is there a way to auto-dispatch it to a comma-separated list of emails?',
      category: 'Feature Requests',
      author: '@billing_ops',
      views: 150,
      date: '2 weeks ago',
      lastReplyTime: '3 days ago',
      lastReplyAuthor: '@lead_dev',
      replies: [
        {
          id: 1,
          author: '@lead_dev',
          body: 'We actually support this! In the Project settings under automated dispatch, you can specify multiple recipient email addresses.',
          date: '3 days ago',
          avatarLetter: 'L'
        }
      ]
    }
  ];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    public router: Router,
    private route: ActivatedRoute,
    private titleService: Title,
    private metaService: Meta
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.classList.add('landing-active');
      window.scrollTo(0, 0);
      window.addEventListener('scroll', this.onWindowScroll, true);

      // Load data from localStorage or fallback to default
      const savedData = localStorage.getItem('xpressinspect_discussions');
      if (savedData) {
        try {
          this.discussionsList = JSON.parse(savedData);
        } catch (e) {
          this.discussionsList = [...this.defaultDiscussions];
        }
      } else {
        this.discussionsList = [...this.defaultDiscussions];
        this.saveToStorage();
      }
    } else {
      this.discussionsList = [...this.defaultDiscussions];
    }

    // Subscribe to query parameters to handle deep linking and browser back navigation
    this.route.queryParams.subscribe(params => {
      const discussionId = params['discussion'];
      if (discussionId) {
        const idNum = parseInt(discussionId, 10);
        const found = this.discussionsList.find(d => d.id === idNum);
        if (found) {
          this.setDiscussionState(found);
        } else {
          this.setDiscussionState(null);
        }
      } else {
        this.setDiscussionState(null);
      }
    });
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

  selectCategory(category: string): void {
    this.selectedCategory = category;
  }

  // Filtered discussions list getter
  get filteredDiscussions(): Discussion[] {
    return this.discussionsList.filter(d => {
      const matchesSearch = 
        d.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        d.body.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        d.category.toLowerCase().includes(this.searchQuery.toLowerCase());
      
      const matchesCategory = 
        this.selectedCategory === 'All' || 
        d.category === this.selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }

  // Select discussion to view by updating query parameters
  selectDiscussion(discussion: Discussion | null): void {
    if (discussion) {
      // Increment views once on selection click
      discussion.views += 1;
      this.saveToStorage();

      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { discussion: discussion.id },
        queryParamsHandling: 'merge'
      });
    } else {
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { discussion: null },
        queryParamsHandling: 'merge'
      });
    }
  }

  private setDiscussionState(discussion: Discussion | null): void {
    this.activeDiscussion = discussion;
    if (isPlatformBrowser(this.platformId)) {
      if (discussion) {
        this.titleService.setTitle(`Discussion: ${discussion.title} | XpressInspect`);
        this.metaService.updateTag({
          name: 'description',
          content: discussion.body.slice(0, 150)
        });
      } else {
        this.titleService.setTitle('Community Forum & Support Hub | XpressInspect');
        this.metaService.updateTag({
          name: 'description',
          content: 'Explore, share, and connect with field operations coordinators, compliance managers, and safety experts using XpressInspect.'
        });
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Submit a new reply
  submitReply(): void {
    if (!this.newReplyBody.trim() || !this.activeDiscussion) return;

    const authorName = this.newReplyAuthor.trim() ? '@' + this.newReplyAuthor.trim().replace(/^@/, '') : '@guest_user';
    const newReply: Reply = {
      id: Date.now(),
      author: authorName,
      body: this.newReplyBody.trim(),
      date: 'Just now',
      avatarLetter: authorName.replace(/^@/, '').charAt(0).toUpperCase()
    };

    this.activeDiscussion.replies.push(newReply);
    this.activeDiscussion.lastReplyTime = 'Just now';
    this.activeDiscussion.lastReplyAuthor = authorName;

    // Reset inputs
    this.newReplyBody = '';
    this.newReplyAuthor = '';

    // Save update to storage
    this.saveToStorage();
  }

  // Create Modal Actions
  openCreateModal(): void {
    this.isCreateModalOpen = true;
  }

  closeCreateModal(): void {
    this.isCreateModalOpen = false;
    this.resetPostForm();
  }

  submitNewPost(): void {
    if (!this.newPostTitle.trim() || !this.newPostBody.trim()) return;

    const authorName = this.newPostAuthor.trim() ? '@' + this.newPostAuthor.trim().replace(/^@/, '') : '@guest_user';
    
    const newDiscussion: Discussion = {
      id: Date.now(),
      title: this.newPostTitle.trim(),
      body: this.newPostBody.trim(),
      category: this.newPostCategory,
      author: authorName,
      views: 1,
      date: 'Just now',
      lastReplyTime: 'No replies yet',
      lastReplyAuthor: authorName,
      replies: []
    };

    // Prepend to top of discussion listings
    this.discussionsList.unshift(newDiscussion);
    
    // Save to local storage
    this.saveToStorage();

    // Close and reset
    this.closeCreateModal();
  }

  private resetPostForm(): void {
    this.newPostTitle = '';
    this.newPostBody = '';
    this.newPostCategory = 'Safety Checklists';
    this.newPostAuthor = '';
  }

  private saveToStorage(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('xpressinspect_discussions', JSON.stringify(this.discussionsList));
    }
  }

  // Navigation helpers for header/footer
  navigateToLandingSection(tabIndex: number, sectionId: string): void {
    this.isMenuOpen = false;
    let routePath = '/';
    if (tabIndex === 1) routePath = '/product';
    else if (tabIndex === 2) routePath = '/pricing';
    
    this.router.navigate([routePath]).then(() => {
      if (isPlatformBrowser(this.platformId)) {
        setTimeout(() => {
          if (sectionId === 'top') {
            window.scrollTo(0, 0);
          } else {
            const el = document.getElementById(sectionId);
            if (el) {
              const yOffset = -80;
              const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
              window.scrollTo(0, y);
            }
          }
        }, 100);
      }
    });
  }

  // Helper method to get overlapping avatars representation for stacked circles
  getUniqueAuthorsForDiscussion(d: Discussion): string[] {
    const list = new Set<string>();
    // Add original author
    list.add(d.author);
    // Add repliers
    d.replies.forEach(r => list.add(r.author));
    // Return array up to 4 items
    return Array.from(list).slice(0, 4);
  }
}
