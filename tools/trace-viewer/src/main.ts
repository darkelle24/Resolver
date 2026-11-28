import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent).catch(error => {
  console.error(error);
  document.body.textContent = 'Resolver Inspector could not start. Please reopen the application.';
});
