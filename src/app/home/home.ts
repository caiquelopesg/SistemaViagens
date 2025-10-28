import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

const STORAGE_KEY = 'reservaForm';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgbModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit, OnDestroy {
  form!: FormGroup;
  sub?: Subscription;

  destinos = ['Paris', 'Nova York', 'Tóquio', 'Rio de Janeiro'];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      destino: ['', Validators.required],
      ida: ['', Validators.required],
      volta: ['', Validators.required],
      passageiros: [1, [Validators.required, Validators.min(1), Validators.max(5)]],
      email: ['', [Validators.required, Validators.email]]
    });

    const salvo = localStorage.getItem(STORAGE_KEY);
    if (salvo) {
      try { this.form.patchValue(JSON.parse(salvo)); } catch {}
    }

    this.sub = this.form.valueChanges.subscribe(v =>
      localStorage.setItem(STORAGE_KEY, JSON.stringify(v))
    );
  }

  ngOnDestroy(): void { this.sub?.unsubscribe(); }

  c(path: string) { return this.form.get(path)!; }

  enviar() {
    if (this.form.invalid) return;
    console.log('Dados enviados:', this.form.value);
    localStorage.removeItem(STORAGE_KEY);
    this.form.reset({ destino: '', ida: '', volta: '', passageiros: 1, email: '' });
  }
}
