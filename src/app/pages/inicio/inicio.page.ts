import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router'; 
import { CitaCardComponent } from '../../components/cita-card/cita-card.component';
import { addIcons } from 'ionicons';
import { settingsOutline, add } from 'ionicons/icons';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,
 
  imports: [IonicModule, CommonModule, FormsModule, CitaCardComponent, RouterModule] 
})
export class InicioPage implements OnInit {

  citaAleatoria = {
    frase: "Y he llegado a la conclusión de que si las cicatrices enseñan, las caricias también.",
    autor: "Mario Benedetti"
  };

  constructor(private router: Router) {
    addIcons({ settingsOutline, add });
  }

  ngOnInit() {
  }

  irAConfiguracion() {
    this.router.navigate(['/configuracion']);
  }

}