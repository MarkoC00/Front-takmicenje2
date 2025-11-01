import { Component } from '@angular/core';
import { ThemeService } from '../../services/theme';

@Component({
  selector: 'app-theme-toggle',
  imports: [],
  templateUrl: './theme-toggle.html',
  styleUrl: './theme-toggle.css'
})
export class ThemeToggleComponent {
constructor(public themeService: ThemeService){}

toggleTheme(): void{
  console.log("cao")
  this.themeService.toggleTheme()
}
}
