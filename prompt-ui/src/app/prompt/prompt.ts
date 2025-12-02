import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-prompt',
  imports: [FormsModule, CommonModule],
  templateUrl: './prompt.html',
  styleUrls: ['./prompt.css'],
  standalone: true
})
export class Prompt {
  promptText: string = '';
  response: string = '';
  loading: boolean = false;  // <-- loader flag

  constructor(private http: HttpClient) {}

  sendPrompt() {
    if (!this.promptText.trim()) return;

    this.loading = true;       // start loader
    this.response = '';        // clear previous response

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
    };

    this.http.post<any>('/v1/chat/completions', body).subscribe({
      next: resp => {
        this.loading = false;  // stop loader
        if (resp && resp.choices && resp.choices.length > 0 && resp.choices[0].message) {
          this.response = resp.choices[0].message.content;
        }
      },
      error: err => {
        this.loading = false;  // stop loader
        this.response = 'Error: Unable to connect to the API.';
        console.error(err);
      }
    });
  }

  copyResponse() {
    if (!this.response) return;
    navigator.clipboard.writeText(this.response).then(() => {
      alert('Response copied to clipboard!');
    });
  }
}
