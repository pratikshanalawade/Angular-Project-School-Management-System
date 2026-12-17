import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Api } from '../../services/api';

@Component({
  selector: 'app-events-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './events-dashboard.html',
  styleUrl: './events-dashboard.scss'
})
export class EventsDashboard {
  events: any[] = [];
  eventForm: FormGroup;
  // This will contain the _id when we edit an event
  selectedEventId: string | null = null;

  constructor(
    private apiService: Api,
    private fb: FormBuilder
  ) {
    // Create Event Form
    this.eventForm = this.fb.group({
      title: ['', Validators.required],
      shortDescription: ['', Validators.required],
      description: ['', Validators.required],
      date: ['', Validators.required],
      time: ['', Validators.required],
      location: ['', Validators.required]
    });

    // Get Events
    this.getEvents();
  }

  // ngOnInit() {
  //   this.onLoad()
  // }
    getEvents() {
      this.apiService.getEvents().subscribe({
        next: (response: any) => {
          console.log('Events API Response:', response);
          this.events = response.data;
        },
        error: (error) => {
          console.error('Error fetching events:', error);
        }
      });
    }

  
  // OPEN ADD EVENT
  openAddEvent() {
    // No event is selected
    this.selectedEventId = null;
    // Clear the form
    this.eventForm.reset();
  }
  //Edit event
  // ==========================================

  editEvent(event: any) {

    console.log('Selected event for edit:', event);

    // Store event ID
    this.selectedEventId = event._id;

    // Convert event date
    const eventDate = new Date(event.date);

    // Get date in yyyy-MM-dd format
    const year = eventDate.getFullYear();

    const month = String(
      eventDate.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
      eventDate.getDate()
    ).padStart(2, '0');
    const date = `${year}-${month}-${day}`;
    // Get time in HH:mm format
    const hours = String(
      eventDate.getHours()
    ).padStart(2, '0');

    const minutes = String(
      eventDate.getMinutes()
    ).padStart(2, '0');

    const time = `${hours}:${minutes}`;
    // Put existing data into form
    this.eventForm.patchValue({

      title: event.title,
      shortDescription: event.shortDescription,
      description: event.description,
      date: date,
      time: time,
      location: event.location

    });
    console.log('Form after patch:', this.eventForm.value);

  }
  // POST EVENT 
  submitEvent() {
    // Check form validation
    if (this.eventForm.invalid) {
      this.eventForm.markAllAsTouched();
      return;
    }
    const formValue = this.eventForm.value;
    // Combine date and time
    const eventDateTime = `${formValue.date}T${formValue.time}`;
    // Data which will be sent to backend
    const eventData = {
      title: formValue.title,
      description: formValue.description,
      shortDescription: formValue.shortDescription,
      date: eventDateTime,
      location: formValue.location

    };

    console.log('Event data being posted:', eventData);

    // IF ID EXISTS → PUT
    // ==========================================

    if (this.selectedEventId) {
      console.log(
        'Updating event ID:',
        this.selectedEventId
      );
      this.apiService
        .putEvent(
          this.selectedEventId,
          eventData
        )
        .subscribe({
          next: (response: any) => {
            console.log(
              'Event updated successfully:',
              response
            );
            // Refresh table
            this.getEvents();
            // Reset form
            this.eventForm.reset();
            // Clear selected ID
            this.selectedEventId = null;
            // Close modal
            document
              .getElementById('closeModalButton')
              ?.click();
          },
          error: (error) => {
            console.error(
              'Error updating event:',
              error
            );
            console.log(
              'Backend error:',
              error.error
            );
          }
        });
    }
    else {
      console.log('Adding new event');
      this.apiService
        .postEvent(eventData)
        .subscribe({
          next: (response: any) => {
            console.log(
              'Event added successfully:',
              response
            );
            // Refresh table
            this.getEvents();
            // Reset form
            this.eventForm.reset();
            // Close modal
            document
              .getElementById('closeModalButton')
              ?.click();

          },

          error: (error) => {
            console.error(
              'Error adding event:',
              error
            );

          }
        });
    }
  }
  delete(event: any) {
    this.apiService.deleteEvent(event._id).subscribe({
      next: (response: any) => {
        if (response && response['status'] === "Y") {
          alert(response.message)
           this.getEvents();
        }
      }, error(error: any) {
        console.error(error);
      }
    });
    console.log(event)
  }
}


