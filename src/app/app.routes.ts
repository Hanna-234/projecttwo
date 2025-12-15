import { Routes } from '@angular/router';
import { concat } from 'rxjs';
import { Contact } from './pages/contact/contact';
import { Card } from './card/card';
import { About } from './pages/about/about';
import { Home } from './pages/home/home';
import { Cloud } from './pages/cloud/cloud';
import { Cyber } from './pages/cyber/cyber';
import { Data } from './pages/data/data';
import { Devops } from './pages/devops/devops';
import { Gis } from './pages/gis/gis';
import { Consulting } from './pages/consulting/consulting';


export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:'full'},
    { path:'contact',component:Contact},
    {path:'card',component:Card},
    {path:'about',component:About},
    {path:'home',component:Home},
    {path:'cloud',component:Cloud},
    {path:'cyber',component:Cyber},
    {path:'data',component:Data},
    {path:'devops',component:Devops},
    {path:'gis',component:Gis},
    {path:'consulting',component:Consulting}
     
];
