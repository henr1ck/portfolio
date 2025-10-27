import { Routes } from '@angular/router';
import { Template } from './template/template';

export const routes: Routes = [
    {
        path: "",
        component: Template,
        children: [
            {
                path: "", loadComponent: () => import('./home/home').then(m => m.Home),
            },
            {
                path: "sobre", loadComponent: () => import('./sobre/sobre').then(m => m.Sobre),
            },
            {
                path: "projetos", loadComponent: () => import('./projetos/projetos').then(m => m.Projetos),
            }, 
            {
                path: "educacao", loadComponent: () => import('./educacao/educacao').then(m => m.Educacao),
            }

        ],
    }
];
