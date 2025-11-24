import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Prompt } from './prompt/prompt';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Prompt],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('prompt-ui');
}
