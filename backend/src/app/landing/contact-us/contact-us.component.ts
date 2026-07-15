import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FadeInDirective } from '../fade-in.directive';

@Component({
  selector: 'app-contact-us',
  imports: [CommonModule, FormsModule, FadeInDirective],
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss']
})
export class ContactUsComponent {
  contactName = '';
  contactEmail = '';
  contactDepartment = 'Sales Inquiry';
  contactMessage = '';
  contactSubmitted = false;

  constructor(public router: Router) {}

  submitContactForm() {
    if (!this.contactName || !this.contactEmail || !this.contactMessage) {
      alert('Please fill in all fields.');
      return;
    }
    console.log('Contact form submitted:', {
      name: this.contactName,
      email: this.contactEmail,
      department: this.contactDepartment,
      message: this.contactMessage
    });
    this.contactSubmitted = true;
  }

  resetContactForm() {
    this.contactName = '';
    this.contactEmail = '';
    this.contactDepartment = 'Sales Inquiry';
    this.contactMessage = '';
    this.contactSubmitted = false;
  }
}
