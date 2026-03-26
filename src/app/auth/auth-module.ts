import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Signup } from './signup/signup';
import { AuthRoutingModule } from './auth-routing.module';

@NgModule({
  declarations: [],
  imports: [CommonModule, AuthRoutingModule, Signup],
  exports: [Signup, AuthRoutingModule]
})
export class AuthModule {}
