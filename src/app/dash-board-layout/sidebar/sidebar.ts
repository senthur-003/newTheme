import { Component } from '@angular/core';
import { Utility } from '../../services/utility';

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class Sidebar {
   constructor(public utilSer:Utility){
    
  }

}
