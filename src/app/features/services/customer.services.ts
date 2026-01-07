import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Customer {
    id: number;
    name: string;
    email: string;
}
@Injectable()
//@Injectable({ providedIn: 'root' })
export class CustomerService {
    private apiUrl = 'http://localhost:5000/api/customers';

    constructor(private http: HttpClient) { }

    getCustomers(): Observable<Customer[]> {
        return this.http.get<Customer[]>(this.apiUrl);
    }
}