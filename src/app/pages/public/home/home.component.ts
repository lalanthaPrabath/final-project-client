import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NoticeService } from '../../../services/notice.service';
import { CategoryService } from '../../../services/category.service';
import { Notice, Category } from '../../../models/notice.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  private noticeService = inject(NoticeService);
  private categoryService = inject(CategoryService);

  notices: Notice[] = [];
  categories: Category[] = [];
  
  searchTerm: string = '';
  selectedCategory: string = '';
  startDate: string = '';
  endDate: string = '';

  loading: boolean = true;

  ngOnInit() {
    this.loadCategories();
    this.loadNotices();
  }

  loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: (data) => this.categories = data,
      error: (err) => console.error('Error loading categories', err)
    });
  }

  loadNotices() {
    this.loading = true;
    this.noticeService.getPublicNotices(
      this.searchTerm, 
      this.selectedCategory, 
      this.startDate, 
      this.endDate
    ).subscribe({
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

  onFilterChange() {
    this.loadNotices();
  }

  clearFilters() {
    this.searchTerm = '';
    this.selectedCategory = '';
    this.startDate = '';
    this.endDate = '';
    this.loadNotices();
  }
}
