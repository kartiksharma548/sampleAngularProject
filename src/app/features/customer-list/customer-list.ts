import { AsyncPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { Customer, CustomerService } from '../services/customer.services';

@Component({
    selector: 'app-customer-list',
    imports: [MatTableModule, AsyncPipe],
    templateUrl: './customer-list.html',
    styleUrl: './customer-list.scss',
    providers: [CustomerService],
    standalone: true,
})
export class CustomerListComponent {
    customers = signal<Customer[]>([]);

    constructor(private service: CustomerService) { }

    ngOnInit() {
        this.service.getCustomers().subscribe(data => this.customers.set(data));
    }
}
