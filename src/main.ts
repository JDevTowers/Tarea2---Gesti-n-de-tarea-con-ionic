import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

// Importar iconos
import { addIcons } from 'ionicons';
import { 
  logOutOutline, 
  cubeOutline, 
  peopleOutline, 
  addCircleOutline, 
  createOutline, 
  trashOutline 
} from 'ionicons/icons';

// Registrar iconos
addIcons({
  'log-out-outline': logOutOutline,
  'cube-outline': cubeOutline,
  'people-outline': peopleOutline,
  'add-circle-outline': addCircleOutline,
  'create-outline': createOutline,
  'trash-outline': trashOutline
});

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular({ mode: 'md' }),
    provideRouter(routes),
  ],
});