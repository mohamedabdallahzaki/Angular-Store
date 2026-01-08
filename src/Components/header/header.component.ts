import { CommonModule, TitleCasePipe } from '@angular/common';
import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { BreadcrumbComponent, BreadcrumbService } from 'xng-breadcrumb';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [BreadcrumbComponent, TitleCasePipe, CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {
  @Input() showIcon = true;
  @Input() iconClass = 'fa-triangle-exclamation';
  @Input() fallbackTitle = 'Page';
  title$: Observable<string>;

  constructor(public bcService: BreadcrumbService) {
    this.title$ = this.bcService.breadcrumbs$.pipe(
      map(bc => {
        const label: any = (bc && bc.length) ? bc[bc.length - 1].label : this.fallbackTitle;
        if (typeof label === 'function') return this.fallbackTitle;
        return (label as string) || this.fallbackTitle;
      })
    );
  }
}
