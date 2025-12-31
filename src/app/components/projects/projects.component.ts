import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  projects = [
    {
      id: 1,
      title: 'Application de Gestion de Dépenses',
      description: 'Système de suivi financier personnel',
      longDescription: 'Application Java permettant de gérer et suivre les dépenses personnelles avec des rapports analytiques.',
      tags: ['Java', 'Swing', 'MySQL', 'JUnit'],
      features: [
        'Interface graphique avec Java Swing',
        'Base de données MySQL pour le stockage',
        'Génération de rapports financiers',
        'Tests unitaires avec JUnit'
      ],
      githubUrl: '#',
      liveUrl: '#'
    },
    {
      id: 2,
      title: 'EMSI SmartPresence - Application Mobile',
      description: 'Système de gestion de présence universitaire',
      longDescription: 'Application mobile pour la gestion et le suivi de présence des étudiants à l\'EMSI.',
      tags: ['Java', 'Android', 'Firebase', 'XML'],
      features: [
        'Scan de QR codes pour enregistrement de présence',
        'Interface intuitive pour étudiants et professeurs',
        'Base de données Firebase en temps réel',
        'Notifications push pour les absences'
      ],
      githubUrl: '#',
      liveUrl: '#'
    },
    {
      id: 3,
      title: 'Système de Gestion de Restauration',
      description: 'Plateforme web pour restaurants',
      longDescription: 'Application web complète pour la gestion de commandes, réservations et stocks de restaurant.',
      tags: ['Python', 'Django', 'HTML/CSS', 'PostgreSQL'],
      features: [
        'Gestion des commandes en temps réel',
        'Système de réservation en ligne',
        'Dashboard administrateur',
        'Base de données PostgreSQL'
      ],
      githubUrl: '#',
      liveUrl: '#'
    },
    {
      id: 4,
      title: 'Plateforme de Streaming Vidéo',
      description: 'Service de streaming personnalisé',
      longDescription: 'Application web de streaming développée avec Spring Boot en backend et Angular en frontend.',
      tags: ['Spring Boot', 'Angular', 'TypeScript', 'MySQL'],
      features: [
        'Authentification sécurisée avec JWT',
        'Player vidéo HTML5 personnalisé',
        'Système de recommandations',
        'Interface responsive et moderne'
      ],
      githubUrl: '#',
      liveUrl: '#'
    }
  ];
}