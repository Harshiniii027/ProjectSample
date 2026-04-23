import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { PromotionService } from '../../../core/services/promotion.service';
import { Promotion } from 'src/app/shared/models/model';

@Component({
  selector: 'app-promotion-manage',
  templateUrl: './promotion-manage.component.html',
  styleUrls: ['./promotion-manage.component.css']
})
export class PromotionManageComponent implements OnInit {
  promotions: Promotion[] = [];
  showForm = false;
  editingId: number | null = null;
  promoForm = this.fb.group({
    code: ['', Validators.required],
    discountType: ['Percentage', Validators.required],
    discountValue: [0, Validators.required],
    validFrom: ['', Validators.required],
    validTo: ['', Validators.required],
    isActive: [true]
  });

  constructor(
    private promotionService: PromotionService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.promotionService.getAllActive().subscribe(data => this.promotions = data);
  }

  openForm(): void {
    this.showForm = true;
  }

  save(): void {
    if (this.editingId) {
      this.promotionService.update(this.editingId, this.promoForm.value).subscribe(() => {
        this.load();
        this.resetForm();
      });
    } else {
      this.promotionService.create(this.promoForm.value).subscribe(() => {
        this.load();
        this.resetForm();
      });
    }
  }

  edit(promo: Promotion): void {
    this.editingId = promo.id;
    this.promoForm.patchValue({
      code: promo.code,
      discountType: promo.discountType,
      discountValue: promo.discountValue,
      validFrom: this.formatDate(promo.validFrom),
      validTo: this.formatDate(promo.validTo),
      isActive: promo.isActive
    });
    this.showForm = true;
  }

  delete(id: number): void {
    if (confirm('Delete promotion?')) {
      this.promotionService.delete(id).subscribe(() => this.load());
    }
  }

  resetForm(): void {
    this.promoForm.reset({ discountType: 'Percentage', isActive: true });
    this.editingId = null;
    this.showForm = false;
  }

  private formatDate(date: Date): string {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    const day = d.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}