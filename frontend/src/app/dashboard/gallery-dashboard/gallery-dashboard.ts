import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-gallery-dashboard',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './gallery-dashboard.html',
  styleUrl: './gallery-dashboard.scss'
})
export class GalleryDashboard {
  galleries: any = [];
  selectedgallery: any = null;
  id: any = ''
  isEdit: boolean = false;

  constructor(private apiService: Api,
    private sanitizer: DomSanitizer,
    private fb: FormBuilder) {

    this.selectedgallery = this.fb.group({
      title: ['', Validators.required],
      date: ['', Validators.required],
      imageUrl: ['', Validators.required]
    })
  }

  ngOnInit() {
    this.onLoad()
  }
  sanitizeUrl(url: string) {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url)
  }
  onLoad() {
    this.apiService.getGalleries().subscribe({
      next: (response: any) => {
        if (response && response['status'] === "Y") {
          response.data.map((obj: any) => {
            obj['images'] = obj.imageUrl.split(',')

          });

          this.galleries = response.data;
          console.log(this.galleries);
        }
      }, error(error: any) {
        console.error(error);
      }
    });
  }
  onSubmit() {
    console.log(this.selectedgallery.value);
    if (this.isEdit) {
      this.apiService.updateGallery(this.id, this.selectedgallery.value).subscribe({
        next: (response: any) => {
          if (response && response['status'] === "Y") {
            alert(response.message)
            this.onLoad();
            this.selectedgallery.reset();

          }
        }, error(error: any) {
          console.error(error);
        }
      });
    } else {
      this.apiService.addGallery(this.selectedgallery.value).subscribe({
        next: (response: any) => {
          if (response && response['status'] === "Y") {
            alert(response.message)
            this.onLoad();
            this.selectedgallery.reset();

          }
        }, error(error: any) {
          console.error(error);
        }
      });
    }
  }
  edit(gallery: any) {
    this.isEdit = true;
    this.selectedgallery.patchValue({
      date: this.formatDateForInput(gallery.date),
      imageUrl: gallery.imageUrl,
      title: gallery.title
    });
    this.id = gallery._id

  }
  formatDateForInput(date: any) {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  delete(gallery: any) {
    this.apiService.deleteGallery(gallery._id).subscribe({
      next: (response: any) => {
        if (response && response['status'] === "Y") {
          alert(response.message)
          this.onLoad();

        }
      }, error(error: any) {
        console.error(error);
      }
    });
    console.log(gallery)
  }

}
