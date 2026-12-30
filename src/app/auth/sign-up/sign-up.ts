import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-sign-up',
  templateUrl: './sign-up.html',
})
export class SignUp {
  protected readonly formMessage = signal('');

  protected onSubmit(): void {
    this.formMessage.set(
      'Online account creation is not connected yet. Please contact the medical centre to register.',
    );
  }
}
