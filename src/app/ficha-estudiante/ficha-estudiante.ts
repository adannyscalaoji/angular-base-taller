import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ficha-estudiante',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ficha-estudiante.html',
  styleUrls: ['./ficha-estudiante.css']
})
export class FichaEstudianteComponent {

  estudiante = {
    nombre: '',
    codigo: null as number | null,
    programa: '',
    semestre: 1,
    correo: '',
    tieneBeca: false,
    colorFavorito: '#2563eb'
  };

  contadorGuardados = signal(0);
  estado = signal('Sin guardar');

  puedeGuardar() {
    return (
      this.estudiante.nombre.trim() !== '' &&
      this.estudiante.correo.trim() !== ''
    );
  }

  validarSemestre() {
    if (this.estudiante.semestre < 1) this.estudiante.semestre = 1;
    if (this.estudiante.semestre > 10) this.estudiante.semestre = 10;
  }

  correoValido() {
    return this.estudiante.correo.endsWith('@unipaz.edu.co');
  }

  guardar() {
    if (!this.puedeGuardar()) {
      this.estado.set('Faltan datos');
      return;
    }

    this.validarSemestre();

    console.log('Datos guardados:', this.estudiante);

    this.contadorGuardados.update(v => v + 1);
    this.estado.set('Guardado ✓');
  }

  limpiar() {
    this.estudiante = {
      nombre: '',
      codigo: null,
      programa: '',
      semestre: 1,
      correo: '',
      tieneBeca: false,
      colorFavorito: '#2563eb'
    };

    this.estado.set('Sin guardar');
    this.contadorGuardados.set(0);
  }
}