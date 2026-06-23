import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from "@angular/router";
0
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterOutlet,RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {}
