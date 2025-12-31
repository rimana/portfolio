import { Component } from '@angular/core';

@Component({
  selector: 'app-achievements',
  standalone: true,
  templateUrl: './achievements.component.html',
  styleUrls: ['./achievements.component.css']
})
export class AchievementsComponent {
  title = 'Expériences & Certifications';
  subtitle = 'Mon parcours académique et professionnel';
  
  experiences = [
    {
      period: 'Stage - Avanzit',
      title: 'Application de Gestion de Tâches',
      description: 'Développement d\'une application de planification et suivi analytique des tâches pour une entreprise de télécommunications.',
      technologies: ['Java', 'Spring', 'Angular', 'MySQL'],
      type: 'professionnel'
    },
    {
      period: 'Stage - Savoye Logistique',
      title: 'Système de Gestion de Stock (WMS)',
      description: 'Participation à l\'élaboration d\'un projet de vente de système WMS et développement d\'une application d\'affectation de livraison.',
      technologies: ['Python', 'Django', 'React', 'PostgreSQL'],
      type: 'professionnel'
    },
    {
      period: 'Certification - Coursera',
      title: 'The Unix Workbench',
      description: 'Certification en ligne sur les systèmes Unix, shell scripting et outils de développement.',
      technologies: ['Unix', 'Bash', 'Git'],
      type: 'certification'
    },
    {
      period: 'Certification - Python',
      title: 'Programming for Everybody',
      description: 'Introduction complète à la programmation Python, des bases aux concepts avancés.',
      technologies: ['Python', 'Programmation'],
      type: 'certification'
    }
  ];
}