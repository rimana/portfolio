import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent {
  title = 'Compétences techniques';
  subtitle = 'Technologies que je maîtrise';
  
  skills = signal([
    { name: 'Java', level: 5, category: 'backend', icon: '☕' },
    { name: 'Python', level: 5, category: 'backend', icon: '🐍' },
    { name: 'Angular', level: 4, category: 'frontend', icon: '⚡' },
    { name: 'Spring Boot', level: 4, category: 'backend', icon: '🌱' },
    { name: 'Django', level: 4, category: 'backend', icon: '🐍' },
    { name: 'HTML/CSS', level: 5, category: 'frontend', icon: '🎨' },
    { name: 'TypeScript', level: 4, category: 'frontend', icon: '📘' },
    { name: 'SQL/Oracle', level: 5, category: 'database', icon: '🗃️' },
    { name: 'C/C++', level: 4, category: 'programmation', icon: '🔧' },
    { name: 'Git', level: 5, category: 'outils', icon: '📦' }
  ]);
}