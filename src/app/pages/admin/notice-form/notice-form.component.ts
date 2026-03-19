import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NoticeService } from '../../../services/notice.service';
import { CategoryService } from '../../../services/category.service';
import { Category } from '../../../models/notice.model';

@Component({
  selector: 'app-notice-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './notice-form.component.html',
  styleUrl: './notice-form.component.css'
})
export class NoticeFormComponent implements OnInit {
  private noticeService = inject(NoticeService);
  private categoryService = inject(CategoryService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  isEditMode = false;
  noticeId = '';
  categories: Category[] = [];
  
  notice = {
    title: '',
    content: '',
    category: '',
    isPinned: false,
    publishDate: '',
    expiryDate: '',
    status: 'published'
  };

  submitting = false;

  ngOnInit() {
    this.loadCategories();
    this.noticeId = this.route.snapshot.params['id'];
    if (this.noticeId) {
      this.isEditMode = true;
      this.loadNotice();
    } else {
      // Default dates for new notice
      const today = new Date();
      this.notice.publishDate = today.toISOString().split('T')[0];
      const nextMonth = new Date();
      nextMonth.setMonth(today.getMonth() + 1);
      this.notice.expiryDate = nextMonth.toISOString().split('T')[0];
    }
  }

  loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: (data) => this.categories = data,
      error: (err) => console.error('Error loading categories', err)
    });
  }

  loadNotice() {
    this.noticeService.getNoticeById(this.noticeId).subscribe({
      next: (data) => {
        this.notice = {
          title: data.title,
          content: data.content,
          category: data.category._id,
          isPinned: data.isPinned,
          publishDate: data.publishDate.split('T')[0],
          expiryDate: data.expiryDate.split('T')[0],
          status: data.status
        };
      },
      error: (err) => alert('Error loading notice')
    });
  }

  onSubmit() {
    this.submitting = true;
    const request = this.isEditMode 
      ? this.noticeService.updateNotice(this.noticeId, this.notice)
      : this.noticeService.createNotice(this.notice);

    request.subscribe({
      next: () => {
        alert(this.isEditMode ? 'Notice updated successfully' : 'Notice created successfully');
        this.router.navigate(['/admin/dashboard']);
      },
      error: (err) => {
        alert('Error: ' + (err.error?.message || 'Something went wrong'));
        this.submitting = false;
      }
    });
  }

  onCancel() {
    this.router.navigate(['/admin/dashboard']);
  }
}
