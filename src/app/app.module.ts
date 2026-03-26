import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AuthModule } from './auth/auth-module';

@NgModule({
  imports: [
    BrowserModule,
    AppRoutingModule,
    AuthModule
  ],
  exports: [
    BrowserModule,
    AppRoutingModule
  ]
})
export class AppModule { }
