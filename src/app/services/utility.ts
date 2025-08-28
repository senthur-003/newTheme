import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class Utility {
  public isActive = signal(true);
  private Active = new BehaviorSubject<boolean>(true);
  public sideMenuToggle() {
    this.isActive.set(!this.isActive());
  }

}
