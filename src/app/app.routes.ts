import { Routes, RouterLink } from '@angular/router';
import { Component} from '@angular/core';
import { NewComp } from './Components/new-comp/new-comp';
import { Home } from './Components/home/home';
import { Sec } from './Components/sec/sec';
import { Parent } from './Components/parent/parent';
import { Child } from './Components/child/child';
import { Employee } from './Components/employee/employee';


    export const routes: Routes = [


        { path: '', component: Home },
        { path: 'new-comp/new-comp', component: NewComp },
        { path: 'sec', component: Sec },
        { path: 'parent', component: Parent },
        { path: 'child', component: Child },
        { path: 'employee', component: Employee }
        
        


        
    ];
 
  


