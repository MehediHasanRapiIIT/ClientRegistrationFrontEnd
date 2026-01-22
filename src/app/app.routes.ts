import { Routes } from '@angular/router';
import { ClientRegistration } from './components/client-registration/client-registration';

export const routes: Routes = [
    {
        path: '',
        component: ClientRegistration,
        pathMatch: 'full'    
    }
];
