import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { MemberService } from '../../services/member.service';
import { Member } from '../../models/member.model';

@Component({
  selector: 'app-member-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './member-form.component.html',
  styleUrls: ['./member-form.component.css'],
})
export class MemberFormComponent {
  memberForm: FormGroup;

  planes = ['Basico', 'Premium', 'Elite'];
  disciplinas = [
    'Karate',
    'Judo',
    'Kickboxing',
    'Muay Thai',
    'Taekwondo',
    'Jiu-Jitsu',
    'Boxeo',
  ];

  constructor(private fb: FormBuilder, private memberService: MemberService) {
    this.memberForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      apellido: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      fechaNacimiento: ['', Validators.required],
      genero: ['', Validators.required],
      planMembership: ['', Validators.required],
      disciplinas: [[], Validators.required],
    });
  }

  // Property getters
  get nombre() {
    return this.memberForm.get('nombre');
  }
  get apellido() {
    return this.memberForm.get('apellido');
  }
  get email() {
    return this.memberForm.get('email');
  }
  get telefono() {
    return this.memberForm.get('telefono');
  }
  get fechaNacimiento() {
    return this.memberForm.get('fechaNacimiento');
  }
  get genero() {
    return this.memberForm.get('genero');
  }
  get planMembership() {
    return this.memberForm.get('planMembership');
  }
  get disciplinasControl() {
    return this.memberForm.get('disciplinas');
  }

  // Manejar checkboxes
  onDisciplinaChange(disciplina: string, event: any) {
    const disciplinasArray = this.memberForm.get('disciplinas')?.value || [];

    if (event.target.checked) {
      disciplinasArray.push(disciplina);
    } else {
      const index = disciplinasArray.indexOf(disciplina);
      if (index > -1) {
        disciplinasArray.splice(index, 1);
      }
    }

    this.memberForm.patchValue({ disciplinas: disciplinasArray });
  }

  // Guardar miembro
  async guardar() {
    if (this.memberForm.valid) {
      try {
        const member: Member = this.memberForm.value;
        await this.memberService.addMember(member);
        alert('¡Miembro registrado exitosamente en KBG Gym! 🥋');
        this.memberForm.reset();
      } catch (error) {
        console.error('Error al registrar miembro:', error);
        alert('Error al registrar. Intenta de nuevo.');
      }
    } else {
      alert('Por favor completa todos los campos correctamente');
      this.marcarCamosComoTocados();
    }
  }

  // Cancelar
  cancelar() {
    if (confirm('¿Estás seguro de que deseas cancelar?')) {
      this.memberForm.reset();
    }
  }

  // Marcar todos como touched
  private marcarCamosComoTocados() {
    Object.keys(this.memberForm.controls).forEach((field) => {
      const control = this.memberForm.get(field);
      control?.markAsTouched();
    });
  }
}
