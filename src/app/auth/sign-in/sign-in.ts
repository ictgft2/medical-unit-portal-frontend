import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-sign-in',
  templateUrl: './sign-in.html',
})
export class SignIn {
  protected readonly formMessage = signal('');

  protected onSubmit(): void {
    this.formMessage.set(
      'Online sign-in is not connected yet. Please contact the medical centre for access.',
    );
  }
}
