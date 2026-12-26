import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  readonly sending = signal(false);
  readonly status = signal<'idle' | 'success' | 'error'>('idle');

  async submitForm(event: Event): Promise<void> {
    event.preventDefault();

    const form = event.target as HTMLFormElement;

    if (!form.reportValidity() || this.sending()) {
      return;
    }

    this.sending.set(true);
    this.status.set('idle');

    try {
      const formData = new FormData(form);
      formData.set('access_key', 'b74ef3cf-aba6-4d9a-be21-a40adf020a19');
      formData.set('subject', 'Sprava z webovej stranky');

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Submission failed');
      }

      form.reset();
      this.status.set('success');
    } catch {
      this.status.set('error');
    } finally {
      this.sending.set(false);
    }
  }
}


