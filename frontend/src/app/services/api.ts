import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class Api {

  constructor(private http:HttpClient) { }

  getNotices(){
    return this.http.get(`${environment.apiUrl}/notice`);
  }
  getEvents(){
    return this.http.get(`${environment.apiUrl}/event`);
  }
   getGalleries(){
    return this.http.get(`${environment.apiUrl}/gallery`);
  }
  getTeachers(){
    return this.http.get(`${environment.apiUrl}/teacher`);
  }
  getContacts(){
    return this.http.get(`${environment.apiUrl}/contact`);
  }
  deleteContact(id:string){
    return this.http.delete(`${environment.apiUrl}/contact/${id}`);
  }
  submitForm(formData:any){
    return this.http.post(`${environment.apiUrl}/contact`,formData);
  }
  addGallery(formData:any){
    return this.http.post(`${environment.apiUrl}/gallery`,formData);
  }
  postEvent(formData:any){
    return this.http.post(`${environment.apiUrl}/event`,formData);
  }
  updateGallery(id:string,formData:any){
    return this.http.put(`${environment.apiUrl}/gallery/${id}`,formData);
  }
  putEvent(id:string,formData:any){
    return this.http.put(`${environment.apiUrl}/event/${id}`,formData);
  }
  deleteGallery(id:string){
    return this.http.delete(`${environment.apiUrl}/gallery/${id}`);
  }
  deleteEvent(id:string){
    return this.http.delete(`${environment.apiUrl}/event/${id}`);
  }
}
