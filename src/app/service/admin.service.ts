import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environnemen } from 'src/environnements/environnement';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  url=environnemen.apiLink;

    header=new HttpHeaders({
      "Authorization":"Bearer "+this.storage.getStringData("token")!
    }
  )

  constructor(public http:HttpClient,public storage:StorageService) { }



  login(email:string,password:string):Observable<any>{
    return this.http.post(this.url+"/auth/login",{"email":email,"password":password})
  }

  getUsers(){
    return this.http.get(this.url+"/admin/users",{headers:this.header})
  }
}
