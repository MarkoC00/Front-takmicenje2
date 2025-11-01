import { Injectable, Renderer2, RendererFactory2 } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  private isLight = false;
  private renderer: Renderer2;

  constructor(private rendererFactory: RendererFactory2) { 
    this.renderer = rendererFactory.createRenderer(null, null)
  }

  toggleTheme(): void {
    this.isLight= !this.isLight
    
    if(this.isLight){
      this.renderer.addClass(document.body, 'light-theme')
    } else {
      this.renderer.removeClass(document.body, 'light-theme')
    }
  }

  get currentTheme(): 'dark' | 'light' {
    return this.isLight ? 'light' : 'dark'
  }
}