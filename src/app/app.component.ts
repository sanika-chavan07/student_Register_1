import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  studentObj = {
  fullName: "Sanika chavan",
  email: "sanu@gmail.com",
  mobileNumber: "7654321234",
  gender: "Female",
  course: "Angular",
  address: "Kolhapur, Maharashtra",
  termsAccepted: true
};
  title = 'Student_RegistrationForm';
  @ViewChild('StudentForm') StudentForm !: NgForm

  onsubmit(){
  if(this.StudentForm.invalid){
    return this.StudentForm.control.markAllAsTouched()
  }
  console.log(this.StudentForm.value);
  this.StudentForm.reset()
  
}
}