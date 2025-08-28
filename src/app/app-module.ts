import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Auth } from './auth/auth';
import { AuthModule } from './auth/auth-module';
import { DashBoardLayout } from './dash-board-layout/dash-board-layout';
import { DashBoardLayoutModule } from './dash-board-layout/dash-board-layout-module';
import { Sidebar } from './dash-board-layout/sidebar/sidebar';
import { Footer } from './footer/footer';


@NgModule({
  declarations: [
    App,
    Auth,
    DashBoardLayout,
    Sidebar,
    Footer
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    AuthModule,
    DashBoardLayoutModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule { }
