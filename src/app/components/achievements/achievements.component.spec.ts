import { Component } from '@angular/core';

@Component({
  selector: 'app-achievements',
  standalone: true,
  templateUrl: './achievements.component.html',
  styleUrls: ['./achievements.component.css']
})
export class AchievementsComponent {
  title = 'Réalisations & Impact';
  subtitle = 'Innovation, collaboration et impact réel à travers la technologie';
  
  achievements = [
    {
      period: 'Déc 2025 – Présent',
      title: 'Google Student Ambassador',
      description: 'Organisation d\'ateliers et événements tech. Promotion des technologies Google auprès des étudiants.'
    },
    {
      period: 'Août 2025 – Oct 2025',
      title: 'Stagiaire IA @ IBM',
      description: 'Contribution à l\'automatisation business par IA. Amélioration de la précision des modèles.'
    },
    {
      period: '2024',
      title: 'Top 15 - Hack India Finalist',
      description: 'Développement d\'un chatbot IA mode intégrant voix, texte et image. Top 15 national.'
    },
    {
      period: 'Depuis 2023',
      title: 'Coders Circle - 1500+ Membres',
      description: 'Co-fondation d\'une communauté tech. Mentorat et collaboration pour accélérer l\'apprentissage.'
    }
  ];
}