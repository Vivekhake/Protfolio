import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-get-in-touch',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './get-in-touch.component.html',
  styleUrls: ['./get-in-touch.component.scss'],
})
export class GetInTouchComponent {
  formData = {
    name: '',
    email: '',
    message: '',
  };

  successMessage = '';
  errorMessage = '';
  isSubmitting = false;

  constructor(private http: HttpClient) {}

  onSubmit() {
    if (!this.formData.name || !this.formData.email || !this.formData.message) {
      this.errorMessage = '⚠️ Please fill in all fields.';
      this.successMessage = '';
      return;
    }

    const formUrl = 'https://api.web3forms.com/submit';
    const data = {
      access_key: '26be227e-ebeb-4e8f-87ec-526adadd6b03', // ✅ your access key
      from_name: this.formData.name, // recommended key
      reply_to: this.formData.email, // correct key name
      message: this.formData.message,
      subject: 'New message from portfolio form',
    };

    console.log('🧩 Sending payload:', data);

    this.isSubmitting = true;
    this.http
      .post(formUrl, JSON.stringify(data), {
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      })
      .subscribe({
        next: (response: any) => {
          console.log('✅ Web3Forms Response:', response);
          if (response.success) {
            this.successMessage =
              '✅ Thank you! Your message has been sent successfully.';
            this.errorMessage = '';
            this.formData = { name: '', email: '', message: '' };
          } else {
            this.errorMessage = '❌ Failed to send. Please try again.';
            this.successMessage = '';
          }
          this.isSubmitting = false;
        },
        error: (error) => {
          console.error('❌ Submission error:', error);
          this.errorMessage =
            'Error submitting form. Check access key or network.';
          this.successMessage = '';
          this.isSubmitting = false;
        },
      });
  }
}
