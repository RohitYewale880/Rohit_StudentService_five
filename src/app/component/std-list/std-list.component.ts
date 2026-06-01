import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { IStd } from 'src/app/models/student';
import { SnakbarService } from 'src/app/service/snakbar.service';
import { StudentService } from 'src/app/service/student.service';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-std-list',
  templateUrl: './std-list.component.html',
  styleUrls: ['./std-list.component.scss']
})
export class StdListComponent implements OnInit {

  stddata ! :Array<IStd>
  constructor(
    private studentservice : StudentService,
    private snakbar : SnakbarService,
    private matdilog : MatDialog
  ) { }

  ngOnInit(): void {
    this.studentservice.getdata().subscribe({
      next : res => {
        this.stddata = res
      }
    })
  }

  trackByfun(index : number, std : IStd){
    return std.stdId
  }

  onRemove(id :string){
    this.matdilog.open(GetconfirmComponent, {
      width : '500px',
      disableClose:true,
      data : `Are you sure do you want to remove this student whoes id is ${id}`
    }).afterClosed().subscribe({
      next : res => {
        if(res){
          this.studentservice.RemoveStudent(id).subscribe({
            next : res => {
              this.snakbar.OpenSnakbar(res.msg)
            },
            error : err => {
              console.log(err);
            }
          })
        }
      }
    })
  }

  onEdit(std :IStd){
    this.studentservice.editstudent$.next(std)
  }
}
