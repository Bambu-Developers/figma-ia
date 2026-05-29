import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  OnInit,
  QueryList,
  ViewChildren,
  inject,
  signal,
  computed,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { RouterLink } from '@angular/router';

function passwordsMatchValidator(
  control: AbstractControl
): ValidationErrors | null {
  const group = control;
  const newPwd = group.get('newPassword')?.value ?? '';
  const confirm = group.get('confirmPassword')?.value ?? '';
  return newPwd === confirm ? null : { passwordsMismatch: true };
}

@Component({
  selector: 'app-reset-password-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reset-password-page.html',
})
class ResetPasswordPage implements OnInit {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly destroyRef = inject(DestroyRef);

  // --- Password visibility toggles ---
  protected readonly showNewPassword = signal(false);
  protected readonly showConfirmPassword = signal(false);

  // --- Countdown timer (purely presentational, static for now) ---
  protected readonly countdownLabel = signal('08:00');

  // --- Verification code: 6 individual digit signals ---
  protected readonly codeDigits = signal<string[]>(['', '', '', '', '', '']);

  // --- Form validity mirrored into a signal so computed() can react to it ---
  private readonly formValid = signal(false);

  // --- Email hint (placeholder; in production this would come from route state) ---
  protected readonly verificationEmail = signal('john.doe@estrellaroja.com.mx');

  // --- Reactive form ---
  protected readonly form = this.fb.group(
    {
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: passwordsMatchValidator }
  );

  protected readonly isFormValid = computed(() => {
    const allDigitsFilled = this.codeDigits().every((d) => d.length === 1);
    return this.formValid() && allDigitsFilled;
  });

  // --- DOM refs for code digit inputs (auto-focus-advance) ---
  @ViewChildren('codeInput') codeInputs!: QueryList<ElementRef<HTMLInputElement>>;

  ngOnInit(): void {
    // Mirror form status into a signal so computed() stays reactive
    this.form.statusChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.formValid.set(this.form.valid));
  }

  protected toggleNewPassword(): void {
    this.showNewPassword.update((v) => !v);
  }

  protected toggleConfirmPassword(): void {
    this.showConfirmPassword.update((v) => !v);
  }

  protected onCodeInput(event: Event, index: number): void {
    const input = event.target as HTMLInputElement;
    const val = input.value.replace(/\D/g, '').slice(-1);
    input.value = val;

    const digits = [...this.codeDigits()];
    digits[index] = val;
    this.codeDigits.set(digits);

    if (val && index < 5) {
      const next = this.codeInputs.get(index + 1);
      next?.nativeElement.focus();
    }
  }

  protected onCodeKeydown(event: KeyboardEvent, index: number): void {
    if (event.key === 'Backspace') {
      const digits = [...this.codeDigits()];
      if (!digits[index] && index > 0) {
        digits[index - 1] = '';
        this.codeDigits.set(digits);
        this.codeInputs.get(index - 1)?.nativeElement.focus();
      } else {
        digits[index] = '';
        this.codeDigits.set(digits);
      }
    }
  }

  protected onCodePaste(event: ClipboardEvent): void {
    event.preventDefault();
    const text = event.clipboardData?.getData('text') ?? '';
    const digits = text.replace(/\D/g, '').slice(0, 6).split('');
    const filled = [...this.codeDigits()];
    digits.forEach((d, i) => (filled[i] = d));
    this.codeDigits.set(filled);
    const focusIdx = Math.min(digits.length, 5);
    this.codeInputs.get(focusIdx)?.nativeElement.focus();
  }

  protected onResendCode(): void {
    // TODO: wire up resend verification code use case
    console.log('resend code');
  }

  protected onSubmit(): void {
    if (!this.isFormValid()) {
      this.form.markAllAsTouched();
      return;
    }
    // TODO: wire up set-new-password use case
    console.log('set password', {
      ...this.form.getRawValue(),
      code: this.codeDigits().join(''),
    });
  }
}

export default ResetPasswordPage;
