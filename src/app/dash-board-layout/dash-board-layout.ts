import { Component } from '@angular/core';
import { Utility } from '../services/utility';


@Component({
  selector: 'app-dash-board-layout',
  standalone: false,
  templateUrl: './dash-board-layout.html',
  styleUrl: './dash-board-layout.scss'
})
export class DashBoardLayout {
  waveColor: string = '#eed70cff';
  constructor(public utilSer:Utility){
}


}
