import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatCardModule } from '@angular/material/card';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { LeadDetailsSheetComponent } from '../lead-details-sheet-component/lead-details-sheet-component';
import { LeadEditDialogComponent } from '../lead-edit-dialog.component/lead-edit-dialog.component';
import { MatDialog } from '@angular/material/dialog';

interface Lead {

    id: number;
    name: string;
    email: string;
    phone: string;
    status: 'New' | 'In Progress' | 'Won' | 'Lost';
}

@Component({
    selector: 'app-leads-list',
    standalone: true,
    imports: [
        CommonModule,
        MatTableModule,
        MatIconModule,
        MatButtonModule,
        MatChipsModule,
        MatCardModule,
        LeadDetailsSheetComponent
    ],
    templateUrl: './leads-component.html',
    styleUrls: ['./leads-component.scss']
})
export class LeadsComponent {
    selectedLeadId: number | null = null;
    constructor(private bottomSheet: MatBottomSheet, private dialog: MatDialog) {

    }

    leads: Lead[] = [
        { id: 1, name: 'Alice Johnson', email: 'alice@mail.com', phone: '9876543210', status: 'New' },
        { id: 2, name: 'Bob Smith', email: 'bob@mail.com', phone: '9123456780', status: 'In Progress' },
        { id: 3, name: 'Charlie Brown', email: 'charlie@mail.com', phone: '9988776655', status: 'Won' },
        { id: 4, name: 'David Lee', email: 'david@mail.com', phone: '9876541122', status: 'Lost' }
    ];

    columns = ['name', 'email', 'phone', 'status', 'actions'];

    statusClass(status: string): string {
        return `status-${status.replace(' ', '\\ ')}`;
    }

    openDetails(lead: Lead) {
        this.selectedLeadId = lead.id;
        this.bottomSheet.open(LeadDetailsSheetComponent, {
            data: lead,
            panelClass: 'lead-details-sheet'
        });
    }

    deleteLead(lead: Lead, event: Event) {
        event.stopPropagation();
        this.leads = this.leads.filter((x) => x.id != lead.id)
    }

    editLead(lead: Lead, event: Event) {
        event.stopPropagation(); // prevent row click

        const dialogRef = this.dialog.open(LeadEditDialogComponent, {
            width: '600px',   // increased width
            maxHeight: '90vh', // prevent overflow
            data: { ...lead }
        });

        dialogRef.afterClosed().subscribe((updatedLead: Lead | undefined) => {
            if (updatedLead) {
                // Update lead in list
                this.leads = this.leads.map(l => (l.id === updatedLead.id ? updatedLead : l));
            }
        });
    }
}
