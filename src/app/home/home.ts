import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { ConnectedPositioningStrategy, IgxOverlayService, OverlaySettings, PositionSettings } from '@infragistics/igniteui-angular/core';
import { IgxButtonDirective } from '@infragistics/igniteui-angular/directives';
import { OverlayCard } from '../overlay-card/overlay-card';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxButtonDirective],
})
export class Home {
  private readonly overlayService = inject(IgxOverlayService);
  private readonly buttonElement = viewChild.required<ElementRef<HTMLElement>>('buttonElement');
  private overlayId?: string;
  private readonly positionSettings?: PositionSettings;

  constructor() {
    // オーバーレイが閉じたら ID を破棄する (サービスも ID を破棄するため)
    this.overlayService.closed
      .pipe(
        filter((x) => x.id === this.overlayId),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe(() => (this.overlayId = undefined));
  }

  protected showOverlay(): void {
    if (!this.overlayId) {
      // target は PositionSettings ではなく、OverlaySettings に指定する
      const overlaySettings: OverlaySettings = {
        target: this.buttonElement().nativeElement,
        positionStrategy: new ConnectedPositioningStrategy(this.positionSettings),
      };
      this.overlayId = this.overlayService.attach(OverlayCard, overlaySettings);
    }
    this.overlayService.show(this.overlayId);
  }
}
