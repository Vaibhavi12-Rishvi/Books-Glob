import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToggleSwitch } from 'primeng/toggleswitch';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { LayoutService } from '../../core/services/layout.service';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-settings-page',
  imports: [FormsModule, PageHeaderComponent, ToggleSwitch],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
})
export class SettingsComponent {
  readonly layout = inject(LayoutService);
  readonly t = inject(LanguageService).t;
}
