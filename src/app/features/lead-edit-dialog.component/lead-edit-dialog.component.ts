import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

interface Lead {
    id: number;
    name: string;
    email: string;
    phone: string;
    status: 'New' | 'In Progress' | 'Won' | 'Lost';
}

@Component({
    selector: 'app-lead-edit-dialog',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule
    ],
    templateUrl: './lead-edit-dialog.component.html'
})
export class LeadEditDialogComponent {
    form: FormGroup;

    constructor(
        private fb: FormBuilder,
        public dialogRef: MatDialogRef<LeadEditDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: Lead
    ) {
        this.form = this.fb.group({
            id: [data.id],
            name: [data.name],
            email: [data.email],
            phone: [data.phone],
            status: [data.status]
        });
    }

    save() {
        if (this.form.valid) {
            this.dialogRef.close(this.form.value);
        }
    }

    cancel() {
        this.dialogRef.close();
    }
}
