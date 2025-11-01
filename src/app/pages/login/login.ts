import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Klub } from '../../models/Klub';
import { ThemeToggleComponent } from '../../components/theme-toggle/theme-toggle';
import { KlubService } from '../../services/klub-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ThemeToggleComponent, CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  activeTab: 'login' | 'register' = 'login';

  // Password visibility
  showPass = false;
  showPassRepeat = false;

  // Register step control
  registerNextStep = false;

  // Login inputs
  loginEmail: string = '';
  loginPassword: string = '';

  // Register inputs
  regImeKluba: string = '';
  regEmail: string = '';
  regPassword: string = '';
  regPasswordRepeat: string = '';
  regDrzava: string = '';
  regGrad: string = '';
  regZip: string = '';
  regAdresa: string = '';
  regBrojTelefona: string = '';

  constructor() {}

  // === Tabs ===
  selectTab(tab: 'login' | 'register') {
    this.activeTab = tab;
    if (this.registerNextStep) this.registerNextStep = false;
  }

  // === LOGIN ===
  onLoginSubmit() {
    if (!this.loginEmail || !this.loginPassword) {
      alert('Please fill in all fields');
      return;
    }

    
  }

  // === REGISTER ===
  onRegisterSubmit() {
    if (!this.regImeKluba || !this.regEmail || !this.regPassword || !this.regPasswordRepeat) {
      alert('Please fill in all required fields');
      return;
    }

    if (this.regPassword !== this.regPasswordRepeat) {
      alert('Passwords do not match');
      return;
    }

    const newKlub: Klub = {
      Id: 0, // backend obično sam generiše
      Email: this.regEmail,
      HashSifra: this.regPassword,
      ImeKluba: this.regImeKluba,
      Grad: this.regGrad,
      Zip: this.regZip,
      Drzava: this.regDrzava,
      Adresa: this.regAdresa,
      BrojTelefona: this.regBrojTelefona
    };

  }

  // === Password toggle ===
  togglePasswordVisibility() {
    this.showPass = !this.showPass;
  }

  togglePasswordRepeatVisibility() {
    this.showPassRepeat = !this.showPassRepeat;
  }

  switchRegisterStep() {
    this.registerNextStep = !this.registerNextStep;
  }
}