import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Auth } from './auth/auth';
import { DashBoardLayout } from './dash-board-layout/dash-board-layout';

const routes: Routes = [
  { path: "auth", component: Auth },
  {path:"home",component:DashBoardLayout},
  { path: "", redirectTo: "auth", pathMatch: "full" }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
