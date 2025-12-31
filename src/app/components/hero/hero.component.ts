import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent {
  greeting = 'Bonjour, je suis';
  name = 'Rim Nabile';
  title = 'Élève Ingénieure en Informatique';
  subtitle = 'Spécialisée en développement web fullstack';
  ctaText = 'Voir mes projets';
}