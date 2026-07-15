import { Routes } from '@angular/router';
import { Landing } from './landing/landing.component';
import { AboutUsComponent } from './landing/about-us/about-us.component';
import { BlogComponent } from './landing/blog/blog.component';
import { CommunityComponent } from './landing/community/community.component';
import { HelpCenterComponent } from './landing/help-center/help-center.component';

export const routes: Routes = [
  // Landing component handles these tab routes:
  { path: '', component: Landing },
  { path: 'product', component: Landing },
  { path: 'pricing', component: Landing },
  { path: 'workflow', component: Landing },
  { path: 'security', component: Landing },
  { path: 'sitemap', component: Landing },
  { path: 'integrations', component: Landing },
  { path: 'contact', component: Landing },

  // Separate page routes:
  { path: 'about-us', component: AboutUsComponent },
  { path: 'blog', component: BlogComponent },
  { path: 'community', component: CommunityComponent },
  { path: 'help-center', component: HelpCenterComponent },

  // Redirect any other route to home page
  { path: '**', redirectTo: '' }
];
