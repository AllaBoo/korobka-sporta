import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

import { appSocialMedia } from '../constants';
import { Events as EventsService } from '../../app/services/events';
import { Sports as SportsService } from '../../app/services/sports';

@Component({
  selector: 'app-popup',
  imports: [],
  templateUrl: './popup.html',
  styleUrl: './popup.css',
})
export class Popup implements OnInit {
  private eventsService = inject(EventsService);
  private sportsService = inject(SportsService);
  private destroyRef = inject(DestroyRef);
  private sanitizer = inject(DomSanitizer);
  public popupContent: {
    title: string;
    description: string;
    info: SafeHtml;
    image: string;
    imagePosition?: string;
  } = {
    title: '',
    description: '',
    info: this.sanitizer.bypassSecurityTrustHtml(''),
    image: '',
    imagePosition: '',
  };
  linkTelegram = appSocialMedia.find((item) => item.name === 'Telegram')?.link;
  ngOnInit() {
    this.eventsService.selectedEvent$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((data) => {
        if (data) {
          this.popupContent = {
            title: data.name,
            description: data.description,
            info: this.sanitizer.bypassSecurityTrustHtml(data.info ?? ''),
            image: data.image,
            imagePosition: data.imagePosition,
          };
        }
      });

    this.sportsService.selectedSport$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((data) => {
        if (data) {
          this.popupContent = {
            title: data.title,
            description: data.description,
            info: this.sanitizer.bypassSecurityTrustHtml(''),
            image: data.image,
          };
        }
      });
  }
  deselect(): void {
    this.sportsService.deselectSport();
    this.eventsService.deselectEvent();
    this.popupContent.title = '';
  }
}
