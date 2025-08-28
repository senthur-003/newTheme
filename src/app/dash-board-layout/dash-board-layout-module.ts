import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashBoardLayoutRoutingModule } from './dash-board-layout-routing-module';
import { Dashboard } from './dashboard/dashboard';
import { Profile } from './profile/profile';
import { Settings } from './settings/settings';




@NgModule({
  declarations: [


    Dashboard,
    Profile,
    Settings
  ],
  imports: [
    CommonModule,
    DashBoardLayoutRoutingModule,

  ],
  exports: [],
})
export class DashBoardLayoutModule { }
