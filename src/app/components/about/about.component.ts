import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  title = 'À propos de moi';
  description = `Étudiante de 23 ans, actuellement en 5ème année d'ingénierie Informatique et Réseaux à l'EMSI. 
  Motivée, rigoureuse et dotée d'un excellent esprit d'analyse, je suis passionnée par 
  l'informatique et les nouvelles technologies. À la recherche d'un stage PFE à partir de février.`;
  
  stats = [
    { label: 'Projets académiques', value: '4+' },
    { label: 'Stages professionnels', value: '2' },
    { label: 'Certifications', value: '6' },
    { label: 'Langues maîtrisées', value: '3' }
  ];
}