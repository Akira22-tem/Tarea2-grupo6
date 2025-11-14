export interface Member {
  id?: string;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  fechaNacimiento: string;
  genero: 'Masculino' | 'Femenino' | 'Otro';
  planMembership: 'Basico' | 'Premium' | 'Elite';
  disciplinas: string[]; // Karate, Judo, Kickboxing, etc.
  activo: boolean;
  fechaRegistro: Date;
  fechaActualizacion?: Date;
}
