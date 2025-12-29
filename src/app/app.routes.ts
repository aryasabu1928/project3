import { Routes } from '@angular/router';
import { Contact } from './pages/contact/contact';
import { About } from './pages/about/about';
import { Service } from './pages/service/service';
import { Cloud } from './cloud/cloud';
import { Data } from './data/data';
import { Devops } from './devops/devops';
import { Cyber } from './cyber/cyber';
import { Home } from './pages/home/home';

export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'contact',component:Contact},
    {path:'about',component:About},
    {path:'service',component:Service},
    {path:'cloud',component:Cloud},
    {path:'data',component:Data},
    {path:'devops',component:Devops},
    {path:'cyber',component:Cyber},
    {path:'home',component:Home}
];
