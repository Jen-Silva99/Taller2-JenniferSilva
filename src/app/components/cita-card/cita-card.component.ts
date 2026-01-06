import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { trash, trashOutline } from 'ionicons/icons';

@Component({
  selector: 'app-cita-card',
  templateUrl: './cita-card.component.html',
  styleUrls: ['./cita-card.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule] 
})
export class CitaCardComponent {

  @Input() cita: any;

   @Output() borrarEvento = new EventEmitter<number>();

  constructor() {
    addIcons({ trash, trashOutline });
  }

   borrar() {
    this.borrarEvento.emit(this.cita.id);
  }
}