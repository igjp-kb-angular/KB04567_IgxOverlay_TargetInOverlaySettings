import { BrowserModule, HammerModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HomeComponent } from './home/home.component';
import { DropDownComponent } from './drop-down/drop-down.component';
import { IgxDropDownModule, IgxButtonModule, IgxToggleModule } from 'igniteui-angular';
import { OverlayCardComponent } from './overlay-card/overlay-card.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    DropDownComponent,
    OverlayCardComponent
  ],
  imports: [
    BrowserModule,
    HammerModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    IgxDropDownModule,
    IgxButtonModule,
    IgxToggleModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
}
