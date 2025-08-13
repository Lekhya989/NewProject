import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthRoutingModule } from './auth-routing-module';
import { Login } from './features/login/login';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { InputField } from '../../common/components/input-field/input-field';
import { Button } from '../../common/components/button/button';
import { Register } from './features/register/register';


 
@NgModule({
  declarations: [
    Login,
    Register
  ],
  
  imports: [
    CommonModule,
    AuthRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    InputField,
    Button
  ]
})
export class AuthModule { } 