import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Empleado } from '../models/empleado';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {

  private apiUrl = 'http://localhost:5000/api/Empleado';

  constructor(private http: HttpClient) { }

  getEmpleados(): Observable<Empleado[]> {
    return this.http.get<Empleado[]>(this.apiUrl);
  }

  addEmpleado(emp: Empleado): Observable<Empleado> {
    return this.http.post<Empleado>(this.apiUrl, emp);
  }

  deleteEmpleado(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}
