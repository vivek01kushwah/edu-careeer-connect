import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class SignupComponent implements OnInit {
  @Output() close = new EventEmitter<void>();

  signupForm: FormGroup;
  showPassword = false;
  showConfirmPassword = false;
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.signupForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
      agreeToTerms: [false, [Validators.requiredTrue]]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit(): void {
  }

  onClose(): void {
    window.history.back();
  }

  passwordMatchValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');
    
    if (!password || !confirmPassword) {
      return null;
    }
    
    return password.value === confirmPassword.value ? null : { passwordMismatch: true };
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  sendToWhatsApp(signupData: any): void {
    // Format the message with signup details
    const message = `
🎉 *New User Signup*

👤 *Name:* ${signupData.fullName}
📧 *Email:* ${signupData.email}
📱 *Mobile:* ${signupData.mobile}
🔐 *Password:* ${signupData.password}
📅 *Date:* ${new Date().toLocaleString('en-IN', { 
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short'
    })}

✅ Terms Accepted: Yes
    `.trim();

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Create WhatsApp URL with user's mobile number (adding 91 country code for India)
    const userWhatsAppNumber = '91' + signupData.mobile;
    const whatsappUrl = `https://wa.me/${userWhatsAppNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
  }

  onSubmit(): void {
    if (this.signupForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      
      const { confirmPassword, agreeToTerms, ...signupData } = this.signupForm.value;
      console.log('Signup data:', signupData);
      
      // Send details to WhatsApp
      setTimeout(() => {
        this.sendToWhatsApp(signupData);
        this.isLoading = false;
        
        // Optional: Show success message
        alert('Signup successful! Details sent to your WhatsApp.');
        
        // Optional: Navigate to login page after a delay
        // setTimeout(() => {
        //   this.router.navigate(['/login']);
        // }, 2000);
      }, 1500);
    } else {
      Object.keys(this.signupForm.controls).forEach(key => {
        this.signupForm.get(key)?.markAsTouched();
      });
    }
  }

  getErrorMessage(field: string): string {
    const control = this.signupForm.get(field);
    if (control?.hasError('required')) {
      const fieldName = field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, ' $1');
      return `${fieldName} is required`;
    }
    if (control?.hasError('email')) {
      return 'Please enter a valid email';
    }
    if (control?.hasError('pattern') && field === 'mobile') {
      return 'Please enter a valid 10-digit mobile number';
    }
    if (control?.hasError('minlength')) {
      const minLength = control.errors?.['minlength'].requiredLength;
      return `Minimum ${minLength} characters required`;
    }
    if (field === 'confirmPassword' && this.signupForm.hasError('passwordMismatch')) {
      return 'Passwords do not match';
    }
    return '';
  }

  onSocialSignup(provider: string): void {
    console.log(`Signing up with ${provider}`);
    // Implement social signup logic here
  }

  navigateToLogin(): void {
    this.router.navigate(['/login']);
  }
}