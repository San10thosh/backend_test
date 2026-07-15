import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml, Title, Meta } from '@angular/platform-browser';
import { FadeInDirective } from '../fade-in.directive';

interface BlogAuthor {
  name: string;
  avatarUrl: string;
}

interface BlogPost {
  id: number;
  title: string;
  description: string;
  category: string;
  date: string;
  author: BlogAuthor;
  featured: boolean;
  svgContent: string;
  safeSvg?: SafeHtml;
  content?: string;
}

@Component({
  selector: 'app-blog',
  imports: [CommonModule, FormsModule, FadeInDirective],
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss']
})
export class BlogComponent implements OnInit, OnDestroy {
  // Search and filter states
  blogSearchQuery: string = '';
  selectedBlogCategory: string = 'All';
  blogCategories: string[] = ['All', 'Product Updates', 'Academy', 'Features'];

  // Navbar states
  isMenuOpen: boolean = false;
  isHidden: boolean = false;
  private lastScrollTop: number = 0;

  // Selected blog state
  selectedBlog: BlogPost | null = null;

  // Blog posts list
  blogsList: BlogPost[] = [
    {
      id: 5,
      title: 'What is XpressInspect?',
      description: 'A comprehensive, mobile-first inspection and compliance management system designed to streamline operational workflows and ensure audit readiness.',
      category: 'Product Updates',
      date: 'Jun 28, 2026',
      author: {
        name: 'Ramya',
        avatarUrl: 'assets/authors/alex.jpg'
      },
      featured: true,
      svgContent: `
        <svg viewBox="0 0 300 200" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:100%; height:100%; color:#0a0942dd;">
          <rect x="30" y="20" width="240" height="160" rx="16" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
          <!-- Notion Style Shield & magnifying glass -->
          <path d="M150 40 L210 60 V110 C210 145 150 170 150 170 C150 170 90 145 90 110 V60 Z" stroke="#2563eb" stroke-width="2.5" fill="#eff6ff"/>
          <circle cx="150" cy="95" r="24" stroke="#0a0942dd" stroke-width="2.5" fill="#ffffff"/>
          <line x1="167" y1="112" x2="185" y2="130" stroke="#0a0942dd" stroke-width="3"/>
          <path d="M142 95 l6 6 l10 -10" stroke="#2563eb" stroke-width="2.5"/>
        </svg>
      `,
      content: `
        <p>In modern operations, managing safety, compliance, and quality standard checklists on paper or disjointed spreadsheets is a major bottleneck. As audits become stricter and operational paces accelerate, organisations need a unified framework. That is where <strong>XpressInspect</strong> comes in.</p>
        
        <h2>Overview of XpressInspect</h2>
        <p>XpressInspect is a comprehensive, mobile-first inspection and compliance management system designed to streamline frontline operations. Built specifically for safety coordinators, quality managers, and inspectors, XpressInspect bridges the gap between field data capture and administrative oversight.</p>
        
        <blockquote>
          "XpressInspect is designed to help teams accelerate reporting cycles while achieving comprehensive compliance traceability."
        </blockquote>
        
        <h2>Key Architectural Features</h2>
        <ul>
          <li><strong>Digital Checklist Builder:</strong> Easily build and dispatch customizable inspection checklists with support for conditional logic, numeric ranges, barcode scans, and photos.</li>
          <li><strong>Device Agnostic & Offline Operation:</strong> Field teams can run inspections on any smartphone or tablet. The local database engine ensures zero data loss even in remote locations without internet access.</li>
          <li><strong>Automated PDF & Excel Reporting:</strong> Once an inspection is completed, the platform instantly generates white-labeled compliance reports, distributing them to stakeholders in real time.</li>
          <li><strong>Compliance Dashboards:</strong> Administrators gain high-level views of audit pass rates, active issues, and corrective actions instantly.</li>
        </ul>
        
        <h2>Why Modern Operations Choose XpressInspect</h2>
        <p>Traditional inspection methods create paperwork delay, transcription errors, and low visibility. XpressInspect guarantees that all checks conform to safety protocols (like ISO/IEC 17020:2012), logs exact GPS locations and timestamps, and creates tamper-proof digital footprints for audit closures. Transitioning your workforce is fast and straightforward, paving the way for immediate efficiency gains.</p>
      `
    },
    {
      id: 6,
      title: 'Digital vs Paper Inspection Reports: Which Is Better?',
      description: 'A comparative breakdown of traditional paper checklist files versus digital reporting platforms on safety, accuracy, speed, and overall compliance costs.',
      category: 'Academy',
      date: 'Jun 25, 2026',
      author: {
        name: 'Santhosh',
        avatarUrl: 'assets/authors/sarah.jpg'
      },
      featured: false,
      svgContent: `
        <svg viewBox="0 0 300 200" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:100%; height:100%; color:#0a0942dd;">
          <rect x="30" y="20" width="240" height="160" rx="16" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
          <!-- Paper Checklist (Left) -->
          <rect x="60" y="50" width="60" height="85" rx="4" stroke="#cbd5e1" stroke-width="2" fill="#ffffff"/>
          <line x1="70" y1="65" x2="110" y2="65" stroke="#cbd5e1" stroke-width="2"/>
          <line x1="70" y1="80" x2="100" y2="80" stroke="#cbd5e1" stroke-width="2"/>
          <line x1="70" y1="95" x2="105" y2="95" stroke="#cbd5e1" stroke-width="2"/>
          <!-- Digital Tablet (Right) -->
          <rect x="155" y="45" width="85" height="95" rx="8" stroke="#0a0942dd" stroke-width="2.5" fill="#ffffff"/>
          <rect x="165" y="55" width="65" height="12" rx="3" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
          <line x1="172" y1="61" x2="210" y2="61" stroke="#2563eb" stroke-width="2"/>
          <rect x="165" y="75" width="65" height="12" rx="3" fill="#e0f2fe" stroke="#2563eb" stroke-width="1.5"/>
          <polyline points="170 81 173 84 179 78" stroke="#2563eb" stroke-width="2" fill="none"/>
          <line x1="184" y1="81" x2="220" y2="81" stroke="#2563eb" stroke-width="2"/>
          <!-- VS text/doodle in center -->
          <circle cx="138" cy="90" r="14" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
          <text x="130" y="94" font-size="11" font-weight="bold" fill="#b45309" font-family="'Inter', sans-serif">VS</text>
        </svg>
      `,
      content: `
        <p>For decades, clipboards and paper worksheets have been the staple of safety and asset inspections. However, as modern operational standards heighten, paper reports are showing major structural flaws. Let's compare paper-based inspection sheets against digital inspection platforms like XpressInspect.</p>
        
        <h2>Comparison Breakdown</h2>
        <table class="article-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Paper Checklists</th>
              <th>Digital Inspections (XpressInspect)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Data Collection</strong></td>
              <td>Manual handwriting, static text fields, high chance of blank responses.</td>
              <td>Guided smart-fields, mandatory inputs, photo uploads, GPS coordinates.</td>
            </tr>
            <tr>
              <td><strong>Turnaround Time</strong></td>
              <td>Requires physical shipping and manual entry, leading to delays.</td>
              <td>Instant. PDF reports are generated and emailed upon inspection submission.</td>
            </tr>
            <tr>
              <td><strong>Security & Records</strong></td>
              <td>Highly vulnerable to water, fire, loss, and handwriting ambiguity.</td>
              <td>Securely archived in the cloud, backed up automatically, fully searchable.</td>
            </tr>
            <tr>
              <td><strong>Audit Trail</strong></td>
              <td>Lacks evidence. Easy to sign off without visiting the actual site.</td>
              <td>Tamper-proof log tracking, timestamped actions, geo-verification.</td>
            </tr>
          </tbody>
        </table>
        
        <h2>The Real Cost of Paper Inspections</h2>
        <p>Many organizations believe that printing paper checklists is cheap. But when you factor in the labor costs of manual transcription, the delays in flagging critical safety exceptions, and the inevitable storage fees for archiving physical paper sheets, the costs mount up significantly.</p>
        
        <h2>Conclusion: The Smart Choice</h2>
        <p>Upgrading to a digital reporting environment is no longer just an optional convenience—it is a critical requirement for maintaining audit readiness and operational excellence. Digital tools help teams spot defects immediately, preventing costly compliance failures before they result in accidents.</p>
      `
    },
    {
      id: 7,
      title: 'How Offline Inspection Software Improves Field Productivity',
      description: 'Explore how offline-capable checklists and local database sync technology ensure safety managers can execute remote audits without connection loss.',
      category: 'Features',
      date: 'May 22, 2026',
      author: {
        name: 'Tharun',
        avatarUrl: 'assets/authors/marcus.jpg'
      },
      featured: false,
      svgContent: `
        <svg viewBox="0 0 300 200" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:100%; height:100%; color:#0a0942dd;">
          <rect x="30" y="20" width="240" height="160" rx="16" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
          <!-- Offline Cloud with Sync Icon -->
          <path d="M120 130 A30 30 0 0 1 110 72 A35 35 0 0 1 175 60 A25 25 0 0 1 200 95 A20 20 0 0 1 190 130 Z" stroke="#0a0942dd" stroke-width="2.5" fill="#ffffff"/>
          <!-- No-Wi-Fi slash in red/orange -->
          <line x1="90" y1="140" x2="210" y2="60" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>
          <!-- Database / Phone local sync -->
          <rect x="65" y="85" width="45" height="70" rx="6" stroke="#2563eb" stroke-width="2" fill="#eff6ff"/>
          <circle cx="87" cy="143" r="4" fill="#2563eb"/>
          <polyline points="72 105 75 108 81 102" stroke="#2563eb" stroke-width="1.5" fill="none"/>
          <polyline points="72 120 75 123 81 117" stroke="#2563eb" stroke-width="1.5" fill="none"/>
        </svg>
      `,
      content: `
        <p>Inspection sites are rarely located in high-connectivity offices. Inspectors regularly find themselves in remote construction yards, steel-reinforced basements, utility shafts, or distant industrial zones. When standard software loses its internet connection, progress stops. Here is how offline inspection capabilities change the game.</p>
        
        <h2>The Connectivity Paradox in Field Audits</h2>
        <p>When software requires a continuous cloud connection to operate, a simple internet dropout can freeze an inspector's screen, causing loss of typed logs or photo uploads. This leads to deep frustration, repeated work, and wasted administrative hours.</p>
        
        <blockquote>
          "Offline capability is not a secondary feature; it is the absolute foundation of reliable field software."
        </blockquote>
        
        <h2>How XpressInspect Solves the Offline Problem</h2>
        <p>XpressInspect is built with a local-first offline architecture using IndexedDB database technology. Here is how the system keeps productivity high:</p>
        <ul>
          <li><strong>Device Caching:</strong> All checklist templates, active projects, and scheduled agendas are saved locally on the device before going out into the field.</li>
          <li><strong>Real-time Saving:</strong> As the inspector proceeds, inputs, signatures, and compressed images are continuously checkpoints-saved locally, ensuring zero data loss.</li>
          <li><strong>Background Re-Syncing:</strong> Once the device senses a connection to Wi-Fi or cellular data, a background worker automatically handles synchronization with the central database.</li>
        </ul>
        
        <h2>Operational Benefits</h2>
        <p>By empowering inspectors to work uninterrupted, offline software eliminates downtime, guarantees high data accuracy at the point of capture, and significantly speeds up audit finalizations. Your frontline teams can work with complete confidence that their data is safe, no matter where their assignments take them.</p>
      `
    },
    {
      id: 1,
      title: 'Advantages of Digital Inspection Checklists',
      description: 'We are thrilled to highlight how digital checklists improve compliance scores, reduce reporting errors, and keep operations teams prepared for any audits.',
      category: 'Features',
      date: 'May 9, 2026',
      author: {
        name: 'Karthikeyan',
        avatarUrl: 'assets/authors/jane.jpg'
      },
      featured: false,
      svgContent: `
        <svg viewBox="0 0 300 200" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:100%; height:100%; color:#0a0942dd;">
          <rect x="30" y="20" width="240" height="160" rx="16" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
          <path d="M50,110 Q80,40 180,40 T250,110 T180,180 T50,110 Z" fill="#eff6ff" stroke="none"/>
          <rect x="95" y="55" width="110" height="110" rx="8" stroke="#0a0942dd" stroke-width="2" fill="#ffffff"/>
          <path d="M135,48h30c3,0 6,3 6,6v6H129v-6C129,51 132,48 135,48z" fill="#cbd5e1" stroke="#0a0942dd" stroke-width="2"/>
          <line x1="115" y1="85" x2="185" y2="85" stroke="#0a0942dd" stroke-width="2"/>
          <line x1="115" y1="110" x2="165" y2="110" stroke="#0a0942dd" stroke-width="2"/>
          <line x1="115" y1="135" x2="175" y2="135" stroke="#0a0942dd" stroke-width="2"/>
          <circle cx="115" cy="85" r="4" fill="#2563eb" stroke="#2563eb"/>
          <circle cx="115" cy="110" r="4" fill="#2563eb" stroke="#2563eb"/>
          <path d="M210,100 L225,85 M225,85 L232,92 L218,107 Z" stroke="#0a0942dd" stroke-width="2" fill="#e0f2fe"/>
        </svg>
      `,
      content: `
        <p>Digitizing your inspection workflows brings instant benefits to compliance auditing and frontline tracking. Moving to digital checklists changes the dynamic of safety management from reactive firefighting to proactive assurance.</p>
        
        <h2>Core Operational Gains</h2>
        <p>Frontline safety operations require accurate records, real-time response to defects, and standardized processes. Digital checklists deliver these benefits directly through several key pillars:</p>
        <ul>
          <li><strong>Increased Auditing Speed:</strong> Instant logs speed up verification, client handovers, and audit closure reviews.</li>
          <li><strong>Lower Transcription Error Rates:</strong> Standardized inputs and validation rules eliminate handwritten formatting typos and missing fields.</li>
          <li><strong>Consolidated Photo Evidence:</strong> Inspectors can snap pictures of equipment wear and tag them directly inside the checklist item, providing unquestionable evidence.</li>
          <li><strong>Automated Reminder Schedulers:</strong> Team members receive automated alerts for upcoming inspections or outstanding items, keeping everyone accountable.</li>
          <li><strong>Durable Cloud Archiving:</strong> Records are stored safely in cloud servers, protecting them from damage or loss and making them searchable instantly.</li>
        </ul>
        <p>With these digital advantages, safety managers can identify trend patterns, predict equipment failures, and demonstrate compliance history to regulatory agencies on demand.</p>
      `
    },
    {
      id: 2,
      title: 'An Online Inspection Builder: How Does It Work?',
      description: 'Understanding the step-by-step mechanics of constructing drag-and-drop templates, custom rules, and instant export flows.',
      category: 'Features',
      date: 'Apr 6, 2026',
      author: {
        name: 'Oveya',
        avatarUrl: 'assets/authors/jane.jpg'
      },
      featured: false,
      svgContent: `
        <svg viewBox="0 0 300 200" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:100%; height:100%; color:#0a0942dd;">
          <rect x="30" y="20" width="240" height="160" rx="16" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
          <!-- Notion Style Checklist Doodle -->
          <circle cx="80" cy="65" r="14" fill="#eff6ff" stroke="none"/>
          <polyline points="73 65 77 69 87 59" stroke="#2563eb" stroke-width="2.5" fill="none"/>
          <line x1="110" y1="60" x2="230" y2="60" stroke="#0a0942dd" stroke-width="3"/>
          <line x1="110" y1="72" x2="190" y2="72" stroke="#64748b" stroke-width="2"/>
          
          <circle cx="80" cy="125" r="14" fill="#e0f2fe" stroke="none"/>
          <polyline points="73 125 77 129 87 119" stroke="#2563eb" stroke-width="2.5" fill="none"/>
          <line x1="110" y1="120" x2="210" y2="120" stroke="#0a0942dd" stroke-width="3"/>
          <line x1="110" y1="132" x2="160" y2="132" stroke="#64748b" stroke-width="2"/>
        </svg>
      `,
      content: `
        <p>Creating standardized inspection procedures across a large organization is a challenge. An online inspection builder solves this by allowing quality managers to design, test, and distribute templates from a central console.</p>
        
        <h2>Designing Custom Inspection Checklists</h2>
        <p>The builder uses a drag-and-drop interface, allowing users to build checklists without coding knowledge. Designers choose from a wide range of input controls, ensuring the form captures exactly what is required on the field:</p>
        <ul>
          <li><strong>Dynamic Form Inputs:</strong> Include text responses, numeric limits, pass/fail toggles, date pickers, and barcode scanners.</li>
          <li><strong>Conditional Branching Logic:</strong> Show or hide questions based on previous selections. For example, if a check fails, the form automatically asks for a corrective action details field.</li>
          <li><strong>Mandatory Attachments:</strong> Enforce uploading photo evidence or capturing digital signatures before the checklist can be submitted.</li>
        </ul>
        
        <h2>Deploying and Iterating Templates</h2>
        <p>Once a template is completed, clicking publish pushes it instantly to the mobile devices of all field personnel. If regulations change, a coordinator can update the template once, and every active inspector will use the updated checklist on their next assignment.</p>
      `
    },
    {
      id: 3,
      title: 'Reasons Why Safety Inspectors Need Checklist Software',
      description: 'Explore the key efficiency gains safety managers achieve when shifting from paper sheets to digital verification platforms.',
      category: 'Academy',
      date: 'Jun 2, 2026',
      author: {
        name: 'Mugesh',
        avatarUrl: 'assets/authors/guy.jpg'
      },
      featured: false,
      svgContent: `
        <svg viewBox="0 0 300 200" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:100%; height:100%; color:#0a0942dd;">
          <rect x="30" y="20" width="240" height="160" rx="16" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
          <!-- Notion Style People/Tablet Doodle -->
          <path d="M80,145 C80,120 95,110 115,110 S150,120 150,145" stroke="#0a0942dd" stroke-width="2.5"/>
          <circle cx="115" cy="80" r="16" stroke="#0a0942dd" stroke-width="2.5" fill="#fef3c7"/>
          
          <path d="M140,145 C140,125 155,115 175,115 S210,125 210,145" stroke="#0a0942dd" stroke-width="2.5" stroke-dasharray="1 1"/>
          <circle cx="175" cy="90" r="14" stroke="#0a0942dd" stroke-width="2.5" fill="#e2e8f0"/>
          
          <rect x="105" y="130" width="55" height="35" rx="5" stroke="#2563eb" stroke-width="2.5" fill="#ffffff" transform="rotate(-6 132 147)"/>
          <line x1="115" y1="145" x2="148" y2="141" stroke="#2563eb" stroke-width="2"/>
        </svg>
      `,
      content: `
        <p>Safety inspectors and operations coordinators operate in high-liability environments where details cannot be missed. Shifting from static checklists to specialized inspection software is essential for maintaining safety standards and legal compliance.</p>
        
        <h2>Key Challenges Solved by Checklist Software</h2>
        <p>Field inspections are often complex and require strict adherence to regulatory standards. Manual checklist systems expose organizations to operational risks that checklist software mitigates:</p>
        <ul>
          <li><strong>Standardizing Procedures:</strong> Software ensures every team member performs the audit in the exact same sequence, leaving no room for corner-cutting or missing critical inspection steps.</li>
          <li><strong>Real-time Alerting:</strong> Critical defects found in the field trigger instant alerts back to the administration office, allowing immediate escalation and preventive maintenance.</li>
          <li><strong>Unquestionable Proof of Activity:</strong> GPS logging and automated timestamps verify that the safety inspector was physically present at the asset location when completing the check.</li>
        </ul>
        
        <h2>Preparing for Inspections on Short Notice</h2>
        <p>When external auditors arrive, retrieving historical paper reports takes hours or days. With checklist software, safety managers can pull up a clean dashboard showing the complete, digital audit history of any asset in seconds, ensuring peace of mind.</p>
      `
    },
    {
      id: 8,
      title: "Getting Started with XpressInspect: A Beginner's Guide",
      description: "A step-by-step walkthrough to help inspectors and coordinators onboard, configure their workspace, and deploy checklists successfully.",
      category: "Academy",
      date: "Jul 05, 2026",
      author: {
        name: "Shyam Prakash",
        avatarUrl: "assets/authors/sarah.jpg"
      },
      featured: false,
      svgContent: `
        <svg viewBox="0 0 300 200" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:100%; height:100%; color:#0a0942dd;">
          <rect x="30" y="20" width="240" height="160" rx="16" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
          <path d="M150 50 L180 110 L150 100 L120 110 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <line x1="150" y1="100" x2="150" y2="150" stroke="#2563eb" stroke-width="2"/>
          <circle cx="150" cy="150" r="6" fill="#2563eb"/>
          <path d="M150 50 L165 70 H135 Z" fill="#3b82f6"/>
          <circle cx="70" cy="80" r="12" fill="#e0f2fe" stroke="#3b82f6" stroke-width="1.5"/>
          <path d="M66 80 L69 83 L75 77" stroke="#3b82f6" stroke-width="2" fill="none"/>
          <circle cx="230" cy="120" r="12" fill="#e0f2fe" stroke="#3b82f6" stroke-width="1.5"/>
          <path d="M226 120 L229 123 L235 117" stroke="#3b82f6" stroke-width="2" fill="none"/>
        </svg>
      `,
      content: `
        <p>Welcome to XpressInspect! Starting with a new platform can seem daunting, but our mobile-first system is built to make onboarding as simple as possible. Whether you are a field inspector executing inspections or an administrator dispatching checklists, this guide will take you from zero to your first completed compliance report.</p>
      

        <h2>Step 1: Configure Your Organization Profile</h2>
        <p>Before launching templates, administrators need to set up the organization profile. Navigate to <strong>Organization Settings</strong> in your dashboard to log company names, branding logos, address headers, and custom white-label layouts. Ensuring your branding is correct at the start means every PDF report will contain your exact corporate identifiers automatically.</p>
        
        <h2>Step 2: Build or Import Your First Checklist</h2>
        <p>Head to the <strong>Checklist Builder</strong>. You can construct a safety list from scratch using our drag-and-drop builder, or select a pre-made compliance template from our academy library. The builder supports multiple field types:</p>
        <ul>
          <li><strong>Pass/Fail Toggles:</strong> For quick condition checks.</li>
          <li><strong>Numeric Boundaries:</strong> Validate temperatures, pressure ratings, or dimensions instantly.</li>
          <li><strong>Image Slots:</strong> Enforce capturing photo evidence for critical wear indicators.</li>
        </ul>

        <h2>Step 3: Assign and Run the Inspection</h2>
        <p>Add field team members in <strong>User Management</strong>, assign them to a checklist, and they will receive an immediate push alert on their device. Inspectors can tap the notification to download the inspection checklist. They can conduct the inspection entirely offline, logging details and taking pictures. Once finished, they sign the digital signature block and submit the checklist. When the device reconnects, the data uploads, and a clean PDF report is emailed directly to administrators!</p>
      `
    },
    {
      id: 9,
      title: "Mastering Comments & Reminders for Collaborative Audits",
      description: "Learn how safety inspectors, field teams, and managers coordinate corrective actions in real time using comments, reminder schedulers, and alerts.",
      category: "Features",
      date: "Jul 01, 2026",
      author: {
        name: "Prabu",
        avatarUrl: "assets/authors/marcus.jpg"
      },
      featured: false,
      svgContent: `
        <svg viewBox="0 0 300 200" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:100%; height:100%; color:#0a0942dd;">
          <rect x="30" y="20" width="240" height="160" rx="16" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
          <rect x="70" y="55" width="100" height="60" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <circle cx="100" cy="85" r="4" fill="#2563eb"/>
          <circle cx="120" cy="85" r="4" fill="#2563eb"/>
          <circle cx="140" cy="85" r="4" fill="#2563eb"/>
          <path d="M90 115 L80 130 L100 130 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <circle cx="200" cy="115" r="28" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>
          <polyline points="200 100 200 115 212 120" stroke="#b45309" stroke-width="3"/>
        </svg>
      `,
      content: `
        <p>In quality and safety auditing, detecting a defect is only half the battle. Resolving issues quickly requires instant communication between the inspector in the field and the maintenance team in the office. XpressInspect features robust inline comments, image attachments, and reminder schedulers to close compliance gaps in record time.</p>

        <h2>Leaving Inline Comments During Audits</h2>
        <p>When an inspector notices a failing condition (such as a corroded valve or a blocked fire exit), they can tap the comment icon next to the question. This opens a threaded sidebar, allowing them to explain the context, request secondary confirmation, and attach an explanatory photo. This metadata is saved alongside the response, giving managers absolute context during review.</p>
        
        <h2>Scheduling Automated Task Reminders</h2>
        <p>Compliance often fails due to simple forgetfulness. Safety managers can schedule automated recurring check reminders. For example, pressure gauges must be calibrated every 3 months. By setting up a calibration schedule in the builder, inspectors automatically receive email and device notifications when a calibration check is due, ensuring complete compliance vigilance.</p>


        <h2>Closing the Feedback Loop</h2>
        <p>By leveraging integrated alerts and comments, organizations prevent critical errors from being buried in endless paperwork files. Maintenance coordinators can respond to comments, tag issues as resolved, upload proof of repair, and create a comprehensive, digital timeline from defect identification to final compliance sign-off.</p>
      `
    }
  ];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    public router: Router,
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer,
    private titleService: Title,
    private metaService: Meta
  ) {}

  ngOnInit(): void {
    // Sanitize the SVG contents once for angular rendering
    this.blogsList.forEach(blog => {
      blog.safeSvg = this.sanitizer.bypassSecurityTrustHtml(blog.svgContent);
    });

    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.classList.add('landing-active');
      window.scrollTo(0, 0);
      window.addEventListener('scroll', this.onWindowScroll, true);
    }

    // Subscribe to query parameters to handle deep linking and browser back navigation
    this.route.queryParams.subscribe(params => {
      const articleId = params['article'];
      if (articleId) {
        const idNum = parseInt(articleId, 10);
        const found = this.blogsList.find(b => b.id === idNum);
        if (found) {
          this.setBlogState(found);
        } else {
          this.setBlogState(null);
        }
      } else {
        this.setBlogState(null);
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

  // Tags filter logic
  selectCategory(category: string): void {
    this.selectedBlogCategory = category;
  }

  // Select blog post for detail view by updating url query parameters
  selectBlog(blog: BlogPost | null): void {
    if (blog) {
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { article: blog.id },
        queryParamsHandling: 'merge'
      });
    } else {
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { article: null },
        queryParamsHandling: 'merge'
      });
    }
  }

  private setBlogState(blog: BlogPost | null): void {
    this.selectedBlog = blog;
    if (isPlatformBrowser(this.platformId)) {
      if (blog) {
        this.titleService.setTitle(`${blog.title} | XpressInspect Blog`);
        this.metaService.updateTag({ name: 'description', content: blog.description });
      } else {
        this.titleService.setTitle('Insights & Operations Updates | XpressInspect Blog');
        this.metaService.updateTag({ name: 'description', content: 'Stay up to date with the latest compliance guidelines, checklists features, and stories from safety inspectors in the field.' });
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }


  // Getter to return filtered blog posts
  get filteredBlogs(): BlogPost[] {
    return this.blogsList.filter(blog => {
      // 1. Search Query filter (matches title or description)
      const matchesSearch = 
        blog.title.toLowerCase().includes(this.blogSearchQuery.toLowerCase()) ||
        blog.description.toLowerCase().includes(this.blogSearchQuery.toLowerCase());
      
      // 2. Category filter
      const matchesCategory = 
        this.selectedBlogCategory === 'All' || 
        blog.category === this.selectedBlogCategory;

      return matchesSearch && matchesCategory;
    });
  }

  // Getter to return featured blog
  get featuredBlog(): BlogPost | undefined {
    // Return featured blog matching search/category filters if possible
    const filtered = this.filteredBlogs;
    return filtered.find(blog => blog.featured);
  }

  // Getter to return grid blogs (non-featured or fallback)
  get gridBlogs(): BlogPost[] {
    const filtered = this.filteredBlogs;
    const featured = this.featuredBlog;
    if (featured) {
      return filtered.filter(blog => blog.id !== featured.id);
    }
    return filtered;
  }

  // Navigation helper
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
