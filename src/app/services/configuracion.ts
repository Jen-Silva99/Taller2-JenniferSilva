import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class ConfiguracionService {

  private readonly KEY_BORRAR = 'borrar_inicio';

  constructor() { }

    async guardarConfiguracion(permitirBorrar: boolean): Promise<void> {
    await Preferences.set({
      key: this.KEY_BORRAR,
      value: String(permitirBorrar)
    });
  }

  async cargarConfiguracion(): Promise<boolean> {
    const { value } = await Preferences.get({ key: this.KEY_BORRAR });
    return value === 'true';
  }
}