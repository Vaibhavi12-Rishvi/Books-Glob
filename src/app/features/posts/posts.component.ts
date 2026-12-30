import { Component, inject } from '@angular/core';
import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { PostsStore } from '../../core/services/posts.store';

/** Smart page: no HTTP, no interfaces, no business rules. It only wires the store to the template. */import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-posts-page',
  imports: [TableModule, Button, InputText, PageHeaderComponent, EmptyStateComponent],
  providers: [PostsStore],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.scss',
})
export class PostsComponent {
  readonly store = inject(PostsStore);
  readonly t = inject(LanguageService).t;
}
