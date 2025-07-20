import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { HomepageComponent } from './homepage/homepage.component';
import { TechnicalSkillComponent } from './technical-skill/technical-skill.component';
import { IntershipComponent } from './intership/intership.component';
import { FeaturedProjectsComponent } from './featured-projects/featured-projects.component';
import { GetInTouchComponent } from './get-in-touch/get-in-touch.component';
import { FooterSectionComponent } from './footer-section/footer-section.component';

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    HomepageComponent,
    TechnicalSkillComponent,
    IntershipComponent,
    FeaturedProjectsComponent,
    GetInTouchComponent,
    FooterSectionComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'profile';
}
