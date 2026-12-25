import { Component, Input } from '@angular/core';
import { ICTA } from '../interface';

@Component({
  selector: 'app-cta',
  imports: [],
  templateUrl: './cta.html',
  styleUrl: './cta.css',
})
export class CTA {
  @Input() theme: 'light' | 'accent' = 'accent';
  @Input() class = '';
  @Input() CTAParams: ICTA = {
    link: '#schedule',
    label: 'Перейти к расписанию и выбору тренировки.',
    text: 'Посмотреть расписание и записаться',
  };
}
