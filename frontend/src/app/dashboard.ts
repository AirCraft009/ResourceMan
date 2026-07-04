import { Component, inject, input, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import {Systeminformation} from 'systeminformation';

import { HttpClient } from '@angular/common/http';
import CurrentLoadData = Systeminformation.CurrentLoadData;

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private BaseUrl = input<string>("http://localhost:3000");
  private httpClient = inject(HttpClient);
  cpuSignal = signal<string>("fetching");

  ngOnInit() {
    this.fetchLoadData();
  }

  fetchLoadData() {
    this.httpClient.get<CurrentLoadData>(this.BaseUrl + "/cpu-load").subscribe({
      next: data => this.cpuSignal.set(String(data.currentLoad)),
      error: err => this.cpuSignal.set(err),
    })
  }
}
