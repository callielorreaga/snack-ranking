import { Component } from '@angular/core';
import { RankingComponent } from './ranking/ranking.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RankingComponent],
  template: '<app-ranking />',
  styleUrl: './app.scss',
})
export class App {}
