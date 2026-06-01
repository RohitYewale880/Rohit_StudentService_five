import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { IStd } from 'src/app/models/student';
import { SnakbarService } from 'src/app/service/snakbar.service';
import { StudentService } from 'src/app/service/student.service';

@Component({
  selector: 'app-std-form',
  templateUrl: './std-form.component.html',
  styleUrls: ['./std-form.component.scss']
})
export class StdFormComponent implements OnInit {

  isineditmode : boolean = false
  @ViewChild('stdform') stdform!:NgForm
  editstd! : IStd
  constructor(
    private stdservice : StudentService,
    private snakbar : SnakbarService
  ) { }

  ngOnInit(): void {
    this.patchform()
  }

  AddStudent(){
    if(this.stdform.valid){
      let newobj : IStd = {
       ...this.stdform.value, stdId : Date.now().toString()
      }
      this.stdservice.Addstd(newobj).subscribe({
        next : res => {
          this.snakbar.OpenSnakbar(res.msg)
        },
        error : err => {
          console.log(err);
        }
      })
    }
  }

  patchform(){
    this.stdservice.editstudent$.subscribe(res => {
      this.isineditmode = true
      this.editstd = res
      this.stdform.form.patchValue(res)
    })
  }

  onupdate(){
    if(this.stdform.valid){
      let updated_obj : IStd = {
       ...this.stdform.value, stdId : this.editstd.stdId
      }
      this.stdservice.updatestd(updated_obj).subscribe({
        next : res => {
          this.snakbar.OpenSnakbar(res.msg)
          this.stdform.reset()
          this.isineditmode = false
        },
        error : err => {
          console.log(err);
        }
      })
    }
  }
}
