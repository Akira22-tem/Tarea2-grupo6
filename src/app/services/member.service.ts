import { Injectable } from '@angular/core';
import {
  Firestore,
  collection,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  getDocs,
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Member } from '../models/member.model';

@Injectable({
  providedIn: 'root',
})
export class MemberService {
  private collectionName = 'members';

  constructor(private firestore: Firestore) {}

  // CREATE - Agregar nuevo miembro
  addMember(member: Member): Promise<any> {
    const memberRef = collection(this.firestore, this.collectionName);
    member.fechaRegistro = new Date();
    member.activo = true;
    return addDoc(memberRef, member);
  }

  // READ - Obtener todos los miembros
  getMembers(): Observable<Member[]> {
    return new Observable((observer) => {
      const memberRef = collection(this.firestore, this.collectionName);

      getDocs(memberRef)
        .then((snapshot) => {
          const members: Member[] = [];
          snapshot.forEach((doc) => {
            members.push({ id: doc.id, ...doc.data() } as Member);
          });
          observer.next(members);
          observer.complete();
        })
        .catch((error) => {
          observer.error(error);
        });
    });
  }

  // READ - Obtener miembros activos
  getActiveMembers(): Observable<Member[]> {
    return new Observable((observer) => {
      this.getMembers().subscribe((members) => {
        const activeMembers = members.filter((m) => m.activo);
        observer.next(activeMembers);
        observer.complete();
      });
    });
  }

  // UPDATE - Actualizar miembro
  updateMember(id: string, member: Partial<Member>): Promise<void> {
    const memberDocRef = doc(this.firestore, `${this.collectionName}/${id}`);
    member.fechaActualizacion = new Date();
    return updateDoc(memberDocRef, { ...member });
  }

  // DELETE - Eliminar miembro
  deleteMember(id: string): Promise<void> {
    const memberDocRef = doc(this.firestore, `${this.collectionName}/${id}`);
    return deleteDoc(memberDocRef);
  }
}
