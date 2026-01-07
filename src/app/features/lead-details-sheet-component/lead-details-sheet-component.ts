import { Component, Inject } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-lead-details-sheet',
    standalone: true,
    imports: [CommonModule, MatTabsModule, MatIconModule],
    templateUrl: './lead-details-sheet-component.html',
    styleUrls: ['./lead-details-sheet-component.scss'],
})
export class LeadDetailsSheetComponent {
    constructor(@Inject(MAT_BOTTOM_SHEET_DATA) public lead: any) { }
}
