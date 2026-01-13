

## Current System 

### 1 Backend

* Java EE (EJB, JAX-RS)
* Session-based authentication (`JSESSIONID`)
* Centralized authorization and security filters
* JSP-based server-side rendering

### 2 Frontend

* JSP pages rendered by the backend
* AngularJS 1.x applied on top of server-rendered HTML
* Heavy usage of `$scope` and `$scope.$parent`
* Routing mostly controlled by Java/JSP
* Tight coupling between Java-rendered DOM and AngularJS controllers
* AngularJS does not fully own routing or page lifecycle
* Business data is often injected directly via JSP

### 3. Next.js Integration Strategy

## Folder structure

```
Browser
   |
   |── /legacy/*  → JSP + AngularJS (unchanged)
   |
   |── /app/*     → Next.js (static export)
   |
   |── /api/*     → Java EJB / JAX-RS
```

* AngularJS and React coexist
* Same backend, same database
* Same authentication and authorization



* process with nextjs static export So no server side rendering

```
npm run build
npm run export
```

output:

```
out/
 ├── index.html
 ├── app/dashboard/index.html
 ├── _next/
```

### 6.3 Deployment in Java

files should be copied into:

```
src/main/webapp/app/
```

Java serves these as standard static resources.

---

## 7. Routing 

* Java will serves static files
* Routing is entirely client-side
* Each route maps to a physical `index.html`

Examples:

```
/app/dashboard → app/dashboard/index.html
/app/users     → app/users/index.html
```

---

## 8. Authentication & Authorization

* Session-based authentication
* `JSESSIONID` cookie
* Java security filters
* Role-based access control

React consumes existing APIs:

```
GET /app/userProfile/read
```

With credentials:

```
fetch('/app/userProfile/read', { credentials: 'include' })
```

Java continues to enforce all security rules.

---

## 9. Required Changes & Breaking Assumptions
* No JSP data injection in html
* No JSP page manipulation
* No Angular in JSP DOM
* React fully owns UI state


## 10. Pros of This Approach

### 10.1 Technical Benefits

* Decouples frontend from backend rendering
* Minimal backend changes
* Parallel development possible

### Cons
* Breaking existing flows
* Auth inconsistencies
* End to end Testing
 