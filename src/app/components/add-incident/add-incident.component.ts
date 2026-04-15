import { Component, ChangeDetectionStrategy, inject, output } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-add-incident',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './add-incident.component.html',
  styleUrls: ['./add-incident.component.css'],
})
export class AddIncidentComponent {
  submitForm = output<{ title: string; description: string; severity: string }>();

  private fb = inject(FormBuilder);
  severities = ['High', 'Medium', 'Low'];

  form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    description: ['', [Validators.required, Validators.minLength(10)]],
    severity: ['', Validators.required],
  });

  onSubmit(): void {
    if (this.form.valid) {
      this.submitForm.emit(this.form.getRawValue());
      this.form.reset();
    }
  }
}
