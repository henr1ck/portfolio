import { Component } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-template',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './template.html',
  styleUrl: './template.scss'
})
export class Template {

}
