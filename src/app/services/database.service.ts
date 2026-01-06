import { Injectable } from '@angular/core';
import { Platform } from '@ionic/angular';
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {

  public dbReady: BehaviorSubject<boolean> = new BehaviorSubject(false);
  
  private sqlite: SQLiteConnection = new SQLiteConnection(CapacitorSQLite);
  private db!: SQLiteDBConnection;
  private citasWeb: any[] = []; 

  constructor(private platform: Platform) {
    this.init();
  }

  async init() {
    if (this.platform.is('capacitor')) {
      try {
        await this.platform.ready();
        this.db = await this.sqlite.createConnection('citas_db', false, 'no-encryption', 1, false);
        await this.db.open();
        
         const schema = `CREATE TABLE IF NOT EXISTS citas (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          frase TEXT NOT NULL,
          autor TEXT NOT NULL
        );`;
        await this.db.execute(schema);
        
        this.dbReady.next(true);
      } catch (e) {
        console.error('Error SQLite', e);
      }
    } 
      else {
      const datos = localStorage.getItem('citas_db');
      if (datos) {
        this.citasWeb = JSON.parse(datos);
      }
      this.dbReady.next(true);
    }
  }

 
  async agregarCita(frase: string, autor: string) {
    if (this.platform.is('capacitor')) {
      if (!this.dbReady.value) return;
      await this.db.run('INSERT INTO citas (frase, autor) VALUES (?, ?)', [frase, autor]);
    } else {
      const nueva = { id: Date.now(), frase, autor };
      this.citasWeb.unshift(nueva);
      this.guardarEnWeb();
    }
  }

  async obtenerCitas() {
    if (this.platform.is('capacitor')) {
          if (!this.dbReady.value) return [];
      const res = await this.db.query('SELECT * FROM citas ORDER BY id DESC');
      return res.values || [];
    } else {
            return [...this.citasWeb];
    }
  }

  async borrarCita(id: number) {
    if (this.platform.is('capacitor')) {
            if (!this.dbReady.value) return;
      await this.db.run('DELETE FROM citas WHERE id = ?', [id]);
    } else {
           this.citasWeb = this.citasWeb.filter(c => c.id !== id);
      this.guardarEnWeb();
    }
  }

  private guardarEnWeb() {
    localStorage.setItem('citas_db', JSON.stringify(this.citasWeb));
  }
}