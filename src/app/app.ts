import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ClientRegistration } from "./components/client-registration/client-registration";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('client-registration');
}
