import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  private temaAtual = 'claro';

  setTema(tema: string) {
    this.temaAtual = tema;
    document.body.setAttribute('data-theme', tema);
  }

  getTema() {
    return this.temaAtual;
  }
}
