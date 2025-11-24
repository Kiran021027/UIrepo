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
  response: string = '';

  constructor(private http: HttpClient) {}

  sendPrompt() {
    const body = {
      "model": "gpt-4.1-mini",
      "messages": [
        {
          "role": "system",
          "content": "You are a helpful assistant which is expert in python development. Only provide python code without any text."
        },
        {
          "role": "user",
          "content": this.promptText
        }
      ]
    }
    this.http.post<any>('/v1/chat/completions', body).subscribe({
      next: resp => {
        if (resp && resp.choices && resp.choices.length > 0 && resp.choices[0].message) {
          this.response = resp.choices[0].message.content;
        }
      },
      error: err => {
        this.response = 'Error: Unable to connect to the API.';
        console.error(err);
      }
    });
  }
}
