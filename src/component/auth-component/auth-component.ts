import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../service/auth-service';
import { Router } from '@angular/router';
import { Welcome } from '../welcome/welcome';
@Component({
  selector: 'app-auth-component',
  imports: [FormsModule],
  templateUrl: './auth-component.html',
  styleUrl: './auth-component.css'
})
export class AuthComponent {
  constructor(private authService : AuthService, private router :Router){}
  email:string ='';
  password:string='';
  message:string="";
  async login(){
    try{
      await this.authService.login(this.email,this.password);
      this.message="connexion reussi";
      
    }catch(error:any){
      this.message= "erreur lors de la connexion " + error.message;
    };
    
  }
  async register(){
    try{
      await this.authService.register(this.email,this.password);
      this.router.navigate(['/Welcome']);
    }catch(error:any){
      this.message="erreur lors de l'enregistrement"+ error.message;
    }
  }
  async logout(){
    try{
      await this.authService.logout();
    }catch(error:any){
      this.message="erreur lors de la deconnexion" + error.message;
    }
  }
}
