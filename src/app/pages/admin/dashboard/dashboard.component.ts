import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NoticeService } from '../../../services/notice.service';
import { Notice, DashboardStats } from '../../../models/notice.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private noticeService = inject(NoticeService);

  stats: DashboardStats | null = null;
  notices: Notice[] = [];
  loading: boolean = true;

  ngOnInit() {
    this.loadStats();
    this.loadAllNotices();
  }

  loadStats() {
    this.noticeService.getDashboardStats().subscribe({
      next: (data) => this.stats = data,
      error: (err) => console.error('Error loading stats', err)
    });
  }

  loadAllNotices() {
    this.loading = true;
    // For admin, we might want a slightly different query or just reuse public with more details
    // For now, reuse it but assuming admin bypasses some filters if we had an admin-only endpoint
    this.noticeService.getPublicNotices().subscribe({
      next: (data) => {
        this.notices = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading notices', err);
        this.loading = false;
      }
    });
  }

  deleteNotice(id: string) {
    if (confirm('Are you sure you want to delete this notice?')) {
      this.noticeService.deleteNotice(id).subscribe({
        next: () => {
          this.notices = this.notices.filter(n => n._id !== id);
          this.loadStats(); // Update counts
        },
        error: (err) => alert('Error deleting notice: ' + err.error?.message)
      });
    }
  }

  exportCSV() {
    this.noticeService.exportToCSV().subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `notices-export-${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err) => console.error('Error exporting CSV', err)
    });
  }
}
