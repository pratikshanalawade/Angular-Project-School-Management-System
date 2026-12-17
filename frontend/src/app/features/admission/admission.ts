import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-admission',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './admission.html',
  styleUrl: './admission.scss'
})
export class Admission {
  admissionform: FormGroup;

  constructor(private fb: FormBuilder) {
    this.admissionform = this.fb.group({
      studentDetails: this.fb.group({
        studentName: ['', Validators.required],
        dob: ['', Validators.required],
        gender: ['', Validators.required],
        age: ['', [Validators.required, Validators.min(3), Validators.max(18)]],
        bloodgroup: [''],
        religion:['',Validators.required],
        casteCategory: ['', Validators.required],
        nationality: ['', Validators.required],
        motherTongue: ['', Validators.required],
        aadhar: ['', Validators.required],

      }),
      admissionDetails: this.fb.group({
        admissionClass: ['', Validators.required],
        academicYear: ['', Validators.required],
        prevSchool: [''],
        reasonLeaving: [''],

      }),
      father: this.fb.group({
        name: ['', Validators.required],
        qualification: ['', Validators.required],
        occupation: ['', Validators.required],
        office: [''],
        contact: ['', Validators.required],
        email: [''],
        aadhar: ['', Validators.required],

      }),
      mother: this.fb.group({
        name: ['', Validators.required],
        qualification: ['', Validators.required],
        occupation: ['', Validators.required],
        office: [''],
        contact: ['', Validators.required],
        email: [''],
        aadhar: ['', Validators.required],
      }),
      guardian: this.fb.group({
        name: [''],
        qualification: [''],
        relation: [''],
        contact: ['',],
        address: [''],

      }),

      addressDetails: this.fb.group({
        presentAddress: ['', Validators.required],
        permanentAdress: ['', Validators.required],
        emergencyContact: ['', Validators.required],
        altContact: ['', Validators.required],

      }),
      documents: this.fb.group({
        studentPhoto: [null, Validators.required],
        
      }),

      declaration: this.fb.group({
        agree: [false, Validators.requiredTrue],
        declarationDate:['',Validators.required]
        

    })
  });
}
copyAddress(event:Event){
  const isChecked=(event.target as HTMLInputElement).checked;
  const present=this.admissionform.get('addressDetails.presentAddress');
  const permanent=this.admissionform.get('addressDetails.permanentAdress');
  if(isChecked && present && permanent){
    permanent.setValue(present.value);
    permanent.disable();
  }else{
    permanent?.enable();
  }

}
generatePDF():void{
  //console.log(this.admissionform.value)
  const content=document.getElementById('pdf');
  if(content){
    content.style.display='block';
    html2canvas(content).then((canvas)=>{
      const imgData=canvas.toDataURL('image/png');
      const pdf=new jsPDF('p','mm','a4')
      const imgProps =pdf.getImageProperties(imgData);
      const pdfWidth=pdf.internal.pageSize.getWidth();
      const pdfHeight=(imgProps.height * pdfWidth)/imgProps.width;

      pdf.addImage(imgData,'PNG',0,0,pdfWidth,pdfHeight);
      pdf.save('admission-formatCurrency.pdf');
    });
    content.style.display='none';
  }
  
}
onImageSelected(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if(file){
    const reader =new FileReader();
    reader.onload=()=>{
      this.admissionform.get('documents.studentPhoto')?.setValue(reader.result)
    };
    reader.readAsDataURL(file)
  }

 
}


}
