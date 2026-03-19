import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Notice, DashboardStats } from '../models/notice.model';

@Injectable({
  providedIn: 'root'
})
export class NoticeService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/notices';
  private dashboardUrl = 'http://localhost:5000/api/dashboard';

  getPublicNotices(search?: string, categoryId?: string, startDate?: string, endDate?: string): Observable<Notice[]> {
    let params = new HttpParams();
    if (search) params = params.set('search', search);
    if (categoryId) params = params.set('category', categoryId);
    if (startDate) params = params.set('startDate', startDate);
    if (endDate) params = params.set('endDate', endDate);

    return this.http.get<Notice[]>(this.apiUrl, { params });
  }

  getNoticeById(id: string): Observable<Notice> {
    return this.http.get<Notice>(`${this.apiUrl}/${id}`);
  }

  createNotice(noticeData: any): Observable<Notice> {
    return this.http.post<Notice>(this.apiUrl, noticeData);
  }

  updateNotice(id: string, noticeData: any): Observable<Notice> {
    return this.http.put<Notice>(`${this.apiUrl}/${id}`, noticeData);
  }

  deleteNotice(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getDashboardStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.dashboardUrl}/stats`);
  }

  exportToCSV(): Observable<Blob> {
    return this.http.get(`${this.dashboardUrl}/export`, { responseType: 'blob' });
  }
}
