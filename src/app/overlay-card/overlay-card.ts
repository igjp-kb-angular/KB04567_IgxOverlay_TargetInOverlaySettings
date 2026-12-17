import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-overlay-card',
  template: '<div class="card">overlay-card works!</div>',
  styles: '.card { padding: 1em 2em; background: #fff; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4); }',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverlayCard {}
