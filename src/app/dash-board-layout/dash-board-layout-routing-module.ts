import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashBoardLayout } from './dash-board-layout';
import { Dashboard } from './dashboard/dashboard';
import { Profile } from './profile/profile';
import { Settings } from './settings/settings';

const routes: Routes = [
  {path:"home",component:DashBoardLayout,children:[
      {path:"dashboard",component:Dashboard },
      {path:"profile",component:Profile},
      {path:"settings",component:Settings},
      {path:"",redirectTo:"dashboard",pathMatch:"full"}
  ] }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashBoardLayoutRoutingModule { }
