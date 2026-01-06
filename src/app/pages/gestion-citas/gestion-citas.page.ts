import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { trashOutline, addCircleOutline } from 'ionicons/icons';
import { DatabaseService } from '../../services/database.service';
import { CitaCardComponent } from '../../components/cita-card/cita-card.component';

@Component({
  selector: 'app-gestion-citas',
  templateUrl: './gestion-citas.page.html',
  styleUrls: ['./gestion-citas.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule, CitaCardComponent]
})
export class GestionCitasPage implements OnInit {

  formularioCita: FormGroup;
  citas: any[] = [];

  constructor(
    private dbService: DatabaseService,
    private fb: FormBuilder 
  ) {
    addIcons({ trashOutline, addCircleOutline });

   
    this.formularioCita = this.fb.group({
      frase: ['', [Validators.required, Validators.minLength(5)]], // Mínimo 5 caracteres
      autor: ['', [Validators.required, Validators.minLength(2)]]  // Mínimo 2 caracteres
    });
  }

  ngOnInit() {
    this.dbService.dbReady.subscribe(isReady => {
      if (isReady) {
        this.cargarCitas();
      }
    });
  }

  async cargarCitas() {
    this.citas = await this.dbService.obtenerCitas();
  }

  async agregarCita() {
       if (this.formularioCita.invalid) {
      return;
    }
    const { frase, autor } = this.formularioCita.value;

    await this.dbService.agregarCita(frase, autor);
    
       this.formularioCita.reset();
    await this.cargarCitas();
  }

  async borrarCita(id: number) {
    await this.dbService.borrarCita(id);
    await this.cargarCitas();
  }
}