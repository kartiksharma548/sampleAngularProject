import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
    selector: 'app-dashboard',
    imports: [CommonModule, MatCardModule, MatIconModule, BaseChartDirective],
    templateUrl: './dashboard.html',
    styleUrl: './dashboard.scss'
})
export class DashboardComponent {

    kpis = [
        { label: 'Customers', value: 1200, icon: 'group' },
        { label: 'Sales', value: 340, icon: 'shopping_cart' },
        { label: 'Revenue', value: '$85K', icon: 'attach_money' },
        { label: 'Tasks', value: 45, icon: 'assignment' }
    ];

    // Chart Options
    chartOptions: ChartOptions = {
        responsive: true,
        plugins: { legend: { position: 'bottom' } }
    };

    // Line Chart Data
    lineChartData: ChartConfiguration<'line'>['data'] = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                data: [5000, 7000, 8000, 6000, 9000, 11000],
                label: 'Sales',
                borderColor: '#3f51b5',
                backgroundColor: 'rgba(63,81,181,0.3)',
                fill: true,
                tension: 0.4
            }
        ]
    };

    // Pie Chart Data
    pieChartData: ChartConfiguration<'pie'>['data'] = {
        labels: ['North America', 'Europe', 'Asia', 'Others'],
        datasets: [{
            data: [40, 25, 20, 15],
            backgroundColor: ['#3f51b5', '#e91e63', '#ff9800', '#4caf50']
        }]
    };

    // Recent Activities
    activities = [
        'New customer registered - John Doe',
        'Invoice #1234 paid by Jane Smith',
        'Added new task: Follow up with client',
        'Closed deal with Acme Corp.'
    ];
    // totalCustomers = signal(5);

    // addCustomer() {
    //     this.totalCustomers.update(v => v + 1);
    // }
}
