import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AboutUs } from '../../Models/about-us.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnInit{
  all: AboutUs[] = [];
  aboutUs: AboutUs = new AboutUs;
 constructor(private client:HttpClient){}
  ngOnInit(): void {
    this.client.get("https://localhost:7180/api/AboutUs").subscribe({
      next:(response)=>{
        console.log(response)
        this.all= response as AboutUs[];
      },
      error:(e)=>{
        console.log(e)
      }
    })
  }

}
