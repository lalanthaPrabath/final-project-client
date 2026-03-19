import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../../services/category.service';
import { Category } from '../../../models/notice.model';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent implements OnInit {
  private categoryService = inject(CategoryService);

  categories: Category[] = [];
  loading = true;
  editingId: string | null = null;
  
  newCategory = { name: '', description: '' };
  editCategory = { name: '', description: '' };

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.loading = true;
    this.categoryService.getCategories().subscribe({
      next: (data) => {
        this.categories = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading categories', err);
        this.loading = false;
      }
    });
  }

  createCategory() {
    if (!this.newCategory.name.trim()) return;
    
    this.categoryService.createCategory(this.newCategory).subscribe({
      next: (cat) => {
        this.categories.push(cat);
        this.newCategory = { name: '', description: '' };
      },
      error: (err) => alert(err.error?.message || 'Error creating category')
    });
  }

  startEdit(category: Category) {
    this.editingId = category._id;
    this.editCategory = { name: category.name, description: category.description || '' };
  }

  cancelEdit() {
    this.editingId = null;
  }

  updateCategory(id: string) {
    if (!this.editCategory.name.trim()) return;

    this.categoryService.updateCategory(id, this.editCategory).subscribe({
      next: (updatedCat) => {
        const index = this.categories.findIndex(c => c._id === id);
        if (index !== -1) {
          this.categories[index] = updatedCat;
        }
        this.editingId = null;
      },
      error: (err) => alert(err.error?.message || 'Error updating category')
    });
  }

  deleteCategory(id: string) {
    if (confirm('Are you sure? Removing a category might orphan some notices.')) {
      this.categoryService.deleteCategory(id).subscribe({
        next: () => {
          this.categories = this.categories.filter(c => c._id !== id);
        },
        error: (err) => alert(err.error?.message || 'Error deleting category')
      });
    }
  }
}
