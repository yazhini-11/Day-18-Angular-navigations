A. Introduction to Angular Routing:



1.What is Angular Routing?



\-Angular Routing maps URL paths  to specific angular components . When the URL in the browser address bar changes

,the Angular router intercepts the change matches the path to configured route and swaps the active component on the screen



2.Why Routing is Required 



Traditional websites request a brand new HTML file from the server on every click causing screen flashes and slow transitions



\-Routing is necessary part of the page instantly

\-Users can copy a URL share it, allowing someone else to lland directly on the exact view

\-Browser history  support - The browser back and forward buttons works naturally as user can move through the app



3.Understanding Page Applications(SPAs)



\-Single Page Application loads single index.html file and a bundle of JavaScript code When u first visit the site

\-After that initial load,the browser never requests another full HTML page



\-Instead js(Angular) dynamically rewrite the current paage by adding, removing and updating components in DOM , giving the web app the fast, smooth fell of a desktop or mobile app





4.Installing and Configuring Angular Router



When u create a new project using Angular CLI 

\-the router package is installed automatically

\-u need to install it manually,run :



npm install @angular/router





5.Understanding provideRouter()



\-In modern standalone Angular applications (which do not use NgModule ),provideRouter() is the function used the routing service a the application root



import { Application } from '@angular/core';

import {provideRouter} from '@angular/router';

import {routes} from './app.routes';





export const appConfig : ApplicationConfig = {

&#x20; providers: \[

]

};



6.Understanding RouterOutlet:



\-<router-outlet> - built in directive act as placeholder in ur HTML template

\-It tells angular where to render the components the current URL



<header> My App </header>

<main>

<router-outlet></router-outlet>

</main>



<footer>My App Footer </footer>



7.Understanding RouterLink



\-routerLink is an attribute used on <a> tags to nnavigate between routes



<nav>



<a routerLink ="/">Home</a>



<a routerLink ="/about"> About </a>



< a \[ routerLink] = "\['/user,userId]">Profile</a>



</nav>



8.Understanding RouterLinkActive

\-automatically adds a CSS to element when it associated its routerLink matches the current active URL.

\-This is used to highlight the active tab in nav menu





9.Navigating Between Components:



* Declarative 

&#x20;  -Nav Bars, Menus, footer, link and user clicks

&#x20;  -Uses the routerLink directive directly inside a HTML templates

* Programmatic

&#x20;    -Redirecting after a form submission,login success or timer

&#x20;    -Injects the Router service in a TypeScript class and calls .navigate().





10.Programmatic Navigation using Router:

&#x20;



\-need to nav using TypeScript logic 



\-if a user clicks login button and their credentials are verified



\-inject Angular's Roter service and call navigate () or navigateByUrl()



import { component,inject} from '@angular/core';

import { router} from '@angular/router';



@Component({

&#x20;  selector: 'app-login';

&#x20;  standalone: true,

&#x20;  template : <button(click = "onLogin()">Log In</button>'





B. Route Configuration:



1.Understanding Route Configuration Objects:



\-routes are configured as an array of js obj(Routes) 

\-Each obj  maps a URL path to component or a redirect action



\-Path

\-Component

\-RedirectTo

\-pathMatch





2.Defining Application Routes:



\-Order matters:

&#x20;- the router  uses a first match wins strategy .It read the array from top o bottom and  stops at a first route that matches the requested URL

\-Always place more specific routes (products/new) above general and dynamic routes

3.Default Routes \& Redirect Routes:



\-user visits the root URL of ur site(https://ex.com) 

\-the URL path is an empty string ('')

\-u handle the default route

\-implemented as redirect route



{path : '' ,redirectTo: '/home' ,pathMatch: ' full' }



4\. Understanding Route Matching Strategies(pathMatch)



\-tells  the router how much of the URL must -match the  URL property



Prefix : 



\-Matches if the URL starts with the specified path. For example, path: 'users' matches /users, /users/1, and /users/settings.





Full:



\-Matches only if the entire remaining URL equals the specific path



5.Wildcard Routes \& Handling Invalid URL



\-User types an invalid URL or click broken link

* router needs a fallback so the app does not crash or show blankspace
* A double asterisk (path : '\*\*') matches any URL string that wasn't caught by earlier routes



C. Route Parameters and Query Parameters:





1.Understanding Route Parameters:



\-Dynamic segments embedded in the URL path

\-They are req by default 

\-route expects a parameter and its missing

\-Angular will not match the route



2.Passing Dynamic IDs through URLs



\-First define a Placeholder ur router config using (:) followed by the parameter name:



export const routes : Routes = \[

{path : 'users/:id , component:UserDetailComponent }

/];



3.Retrieving Parameters Using ActivateRoute



Snapshot:



\-read parameter value once the components initializes 

\-uses this only if the user will never navigate from /user1 directly to /user2/ without leaving the component first





Observables:



\-Subscribes to parameters changes over time

\-If the component stays on screen while URL Id updates 



Using paraMap:



\-is an observable map object on ActivatedRoute that provides safe methods like .get() and .has() to extract as route parameters





import { component,OnInit , inject}

import {ActivateRoute} from '@angular/router';



@Component ({

selector: 'app-user-detail',

template:'<p>User ID : {{ userId}} </p>

})

export class UserDetailComponent implements OnInit {

&#x20; private route = inject (ActivatedRouted);





5.Passing Query Parameters



\-Query Parameters:



* appears after ? in the URL 
* Pass them in templates using the directive alongside routerLink:
* Preserving /Merging : Add queryParameterHandling = "merge" on the <a> tag to keep existing query parameters while adding or updating new ones



6.Retrieving Query Parameters:



\-route parameters  ,  retrieve query parameters from ActivatedRoute  using either snapshot snapshot.queryParamMap or the reactive queryParaMap observable:



ngOnInit(): void{

&#x20;  const category = this.route.snapshot.queryParamMap.get('category');

this.route.queryParamMap.subscribe(params => {

&#x20;    const sortOrder = params.get('sort');

&#x20;    const hasFilter = params.has('category');

});

}



7.Optional Route Parameters:



Passing optional parameters: 



\-pass an obj inside the routerlink array immediately after route path

<a \[routerLink] ="\['/users',{role : 'admin' , ' active: true }]">Admin Users </a>



\-Retrieving optional parameters:



8.Programmatic Navigation with Parameters:



\-u need to navigate inside ur TypeScript logic 

\-such as form submission or button click

\-inject the Router service and call.navigate()



E.Route Gaurds



1.What are route guards?



\-gatekeeper functions

* that run before or during router navigation to decide whether a user can enter,leave or match a route





* They return boolean a UrlTree/RedirectCommand or an Observation /Promise resolving to those values



2.Why route guards are required?



\-Access control:



Block unauthenticated user or unauthorized user roles from viewing restricted pages



\-Data Protection:

Warn users before leaving a route when a form has  unsaved changes 

\-Smooth navigation : Redirect users to a login or fallback instead of loading broken  views 

\-Bundle Optimization: Prevent lazy-loaded feature modules or components from downloading when a user lacks permisssion



3.Introduction to canActivate



\-canActivate checks wheather a user is allowed to enter a route



\-If it returns true,navigation proceeds

\-If it returns ffalse ,navigation is canceled

\-If it returns a UrlTree or RedirectCommand , the router redirects to the path (e.g.,/login)



4.Introduction to CanActivateChild:



\-It works like CanActivate expect it run before it runs before entering any child routine of apatent route .

\-Placing it once on a parent route



5.Introduction to CanDeactivate



\-It checks wheather a user is allowed to leave the current route 

\-It receives the active component instance as an arguement,making it deal for checking

6.Introduction to CanMatch



\-CanMatch decides wheather  a route configuration should be matched at all during URL



\-Unlike CanActivate ,returning false does not stop navigation - instead , the router skips the route defination and continiues checking the next matching route in the array



7.Implementing functional route guards:



\-uses plain ts functions



\-CanActivateFn

\-CanActivateChildren

\-CanDeactivateFn

\-CanMatchFn







8.Protecting routes based on authentication status



\-authentication guard checks if a user is logged in and redirects unauthenticated visitors to /login



9.Restricting access based on user roles:





\-Role based access uses a factory function returning guard 

* such as CanActivateFn to verify wheather current user holds required role





F.Lazy Loading:





1.What is Lazy Loading :



\-It is a angular is a routing technique that delays and executing

in js for specific components or feature routes untill the user actually navigates to them







2.Eager Loading vs Lazy Loading:



Eager Loading :



* &#x20;immediately during initial app startup
* demand only when the user visits the route



Bundle Impact:



* Increases the main initial bundle size
* Spilt into separate smaller JS chuncks



3.Why Lazy loading is imp?



faster startup: 

* user see and interact with the landing page sooner because the js script



4.Lazy Loading stanndalone components:



\-It doesnt need @ngModule



\-u attach loadComponent directly to a route defination





import {Routes} from '@angular/router'

export const routes: Routes = \[

{

path: 'about',

loadComponent :() =>





5.Lazy Loading Feature routine:

\-feature area has multiple sub pages 

\-group its route file and load them via



6.Understanding loadComponent()



\-purpose : lazy load a single standalone components when its route becomes active

\-Return value: takes a callback returning promise (usually via dynamic import())

\-Injection context -Runs inside the current route injection meaning u can use inject() inside loader if needed



7.Understanding loadChildern()



\-Lazy loads on entire tree of child routes during routes

\-ideal for feature domain that share route level providers,guards or nested layout



8.Introduction Angular Code Splitting:



\-main.js holds only the core app shell and eagerly loaded routes

\-separate lazy chunks

\-generated for each lazy route boundary

req over HTTP



9.How Lazy Loading Improves initial Application Loading:



\-Smaller initial download:



the browser fetches a much smaller main.js bundle over the network



\-Less javascript parsing \&  compilation:



browser fetches a much smaller main.js bundle over the network



G.Router Events and Advanced Navigation





1.Understanding Router events:



\-user navigates from one view to another , the angular Router emits sequence of events through its router.events





\-NavigationStart 

\-NavigationCancel

\-NavigationError





2.Displaying Active Navigation States:



\-router.events , u can listen to these four events in ur root AppComponent to show  and hide a loading spinner automatically whenever a route



import { Component,inject,signal} from '@angular/core';

import{

&#x20; Router,

&#x20; RouterOutlet,

&#x20; NavigationStart,

&#x20; }

from 'angular/router'



@Component ({

&#x20; selector: 'app-root',

&#x20; standalone: true,

&#x20; imports: \[RouterOutlet],

&#x20; template:

&#x20;    @if (isNavigating()) {

&#x20;       <div class = "progress-bar"> Loading....</div>

}



3.When does NavigationStart fire and what is its main use case



\-fires the instant angular begins navigating to new route whether triggered by clicking a routerLink calling router.navigate()

\-browser back/forward button .Its primary uses standing global loading  spinner or progress bar





4.When does NavigationEnd fire and What is it commonly used for?



\-fires after a route transition succeeds, all guards pass, resolvers finish and the target component activates

\-send page activates



5.What triggers NavigationCancel?



* fires when an active navigation is aborterd before completion.
* This happens when a route guard 
* returns false or redirects 
* user to another route via UrlTree



6.What triggers NavigationError?



* NavigationError fires when an - unhandled exception occurs  during navigation
* \- causes:
* includes network request while downloading lazy-loaded  chunk 
* it navigates to a malformed URL



6.How do u display loading indicator during active navigation without it getting stuck?



\-subscribe to router.events in ur root component



\-set loading flag to true on NavigationError



\-if it is false then NavigationEnd,NaviagtionCancel,NavigationError



8.What is difference between NavigationCancel and NavigationError?



NavigationCancel:



\-Intentional stop caused by applicatiion logic authentication guard bloacking an unauthorized user or a user cancelling navigation



NavigationError: 



\-is an unexpected failure or crash during the routing pipeline



\-404 network failure fetching  a lazy loaded bundlle or  runtime exception in a resolver



9.How do u handle navigation error globally in modern angular?



\-pass withNavigationErrorHandler() to provideRouter() inside app.config.ts .Inside the callback u can log the error an use inject(Router)



10.What is static Route data, and how do u define it



\-Static route data is obj fixed key value pairs directly attached directly to a route defination in app.route.ts





11.What is dynamic resolved data (resolve) and how does it affect in navigation lifecycle ?



* dynamic resolved data uses a functional resolver attached to the resolve property of route to fetch asynchronous data before component loads



12\. What happens to navigation if a route resolver throws an error and doesn't catch it?



* Angular aborts the navigation never activates the target component emits NavigationError evvent containing the error object.
* To prevent broken navigation error inside the resolver using Rxjs
* CatchError() and return either fallback data or redirectCommand /UrlTree.







