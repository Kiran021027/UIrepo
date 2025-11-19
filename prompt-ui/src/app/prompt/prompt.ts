import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-prompt',
  imports: [ FormsModule, CommonModule ],
  templateUrl: './prompt.html',
  styleUrl: './prompt.css',
  standalone: true
})
export class Prompt {
  promptText: string = '';
  response: any;

  constructor(private http: HttpClient) {}

  sendPrompt() {
    const body = {
      "model": "gpt-3.5-turbo",
      "messages": [
        {
          "role": "user",
          "content": this.promptText
        }
      ]
    }
    this.http.post('http://localhost:8000/v1/chat/completions', body).subscribe(resp => {
      this.response = resp;
    })
  }
}
