import { Routes } from '@angular/router';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('@layout/auth-layout/auth-layout'),
        children: [
            {
                path: '',
                loadComponent: () => import('@pages/auth/auth-page/auth-page'),
            },
            {
                path: 'forgot-password',
                loadComponent: () => import('@pages/auth/forgot-password-page/forgot-password-page'),
            }
        ]
    }
];

export default routes;