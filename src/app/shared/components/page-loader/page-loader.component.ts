import { Component, inject } from '@angular/core';
import { ProgressSpinner } from 'primeng/progressspinner';
import { LoadingService } from '../../../core/services/loading.service';

/** THE loader for the whole app. Mounted once in app.html. Driven only by LoadingService. */import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-page-loader',
  imports: [ProgressSpinner],
  templateUrl: './page-loader.component.html',
  styleUrl: './page-loader.component.scss',
})
export class PageLoaderComponent {
  readonly loading = inject(LoadingService);
  readonly t = inject(LanguageService).t;
}
