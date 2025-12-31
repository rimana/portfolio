import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  name = 'Rim Nabile';
  
  quickLinks = [
    { label: 'Accueil', href: '#home' },
    { label: 'À propos', href: '#about' },
    { label: 'Projets', href: '#projects' },
    { label: 'Compétences', href: '#skills' },
    { label: 'Expériences', href: '#achievements' }
  ];
  
  socialLinks = [
    { label: 'GitHub', href: 'https://github.com', icon: 'G' },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'L' },
    { label: 'Email', href: 'mailto:rimna438@gmail.com', icon: 'E' }
  ];
  
  contact = {
    email: 'rimna438@gmail.com',
    phone: '+212 600 590 769',
    location: 'Hassania 1, Bd la résistance n°230, Mohammadia, Maroc'
  };
}