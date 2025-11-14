import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MemberService } from '../../services/member.service';
import { Member } from '../../models/member.model';

@Component({
  selector: 'app-member-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './member-list.component.html',
  styleUrls: ['./member-list.component.css'],
})
export class MemberListComponent implements OnInit {
  members: Member[] = [];
  loading: boolean = true;

  constructor(private memberService: MemberService) {}

  ngOnInit() {
    this.loadMembers();
  }

  // Cargar miembros
  loadMembers() {
    this.loading = true;
    this.memberService.getMembers().subscribe({
      next: (data) => {
        this.members = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar miembros:', error);
        this.loading = false;
      },
    });
  }

  // Eliminar miembro
  async deleteMember(id: string | undefined, nombre: string) {
    if (!id) return;

    if (confirm(`¿Estás seguro de eliminar a ${nombre}?`)) {
      try {
        await this.memberService.deleteMember(id);
        alert('Miembro eliminado exitosamente');
        this.loadMembers(); // Recargar lista
      } catch (error) {
        console.error('Error al eliminar:', error);
        alert('Error al eliminar miembro');
      }
    }
  }

  // Cambiar estado activo/inactivo
  async toggleActive(member: Member) {
    if (!member.id) return;

    try {
      await this.memberService.updateMember(member.id, {
        activo: !member.activo,
      });
      this.loadMembers(); // Recargar lista
    } catch (error) {
      console.error('Error al actualizar estado:', error);
      alert('Error al cambiar estado');
    }
  }

  // Formatear fecha
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-EC');
  }

  // Formatear array de disciplinas
  getDisciplinas(disciplinas: string[]): string {
    return disciplinas.join(', ');
  }
  // Contar miembros activos
  getActiveMembersCount(): number {
    return this.members.filter((m) => m.activo).length;
  }
}
