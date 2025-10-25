import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, Validators } from '@angular/forms';
import { AboutUs } from '../../Models/about-us.model';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-add-about-us',
  imports: [FormsModule,CommonModule],
  templateUrl: './add-about-us.html',
  styleUrl: './add-about-us.css',
})
export class AddAboutUs {
  aboutUs: AboutUs = new AboutUs;
  constructor(private client:HttpClient){}
// aboutUsForm = new FormGroup({
//     Title: new FormControl('', Validators.required),
//     Description: new FormControl('', Validators.required),
//     Photo: new FormControl('', Validators.required),
//     DomainName: new FormControl(''),
//     IP: new FormControl('', [Validators.required, Validators.pattern(
//       /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/
//     )]),
//     InsId: new FormControl(0, Validators.required),
//     InsBranchId: new FormControl(0, Validators.required)
//   });

  onSubmit() {
     console.log( this.aboutUs)
      this.client.post("https://localhost:7180/api/AboutUs",this.aboutUs).subscribe({
      next:(response)=>{
        console.log(response)
         location.href="/"
      },
      error:(e)=>{
        console.log(e)
      }
    })
  }

}
