import { Routes } from '@angular/router';
import { RoleGuard } from './auth/guard/guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  // Super Admin Dashboard with child routes
  {
    path: 'super-admin-dashboard',
    loadComponent: () =>
      import('./super-admin/super-admin-dashboard/super-admin-dashboard').then(
        m => m.SuperAdminDashboard
      ),
      canActivate: [RoleGuard],
  data: { roles: ['SuperAdmin'] },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./super-admin/components/dashboard-home/dashboard-home').then(
            m => m.DashboardHome
          ),
          canActivate: [RoleGuard],
          data: { roles: ['SuperAdmin'] }
      },
      {
        path: 'register-admin',
        loadComponent: () =>
          import('./super-admin/components/register-admin/register-admin').then(
            m => m.RegisterAdmin
          ),
          canActivate: [RoleGuard],
          data: { roles: ['SuperAdmin'] }
      },
      {
        path: 'register-organizer',
        loadComponent: () =>
          import('./super-admin/components/register-organizer/register-organizer').then(
            m => m.RegisterOrganizer
          ),
          canActivate: [RoleGuard],
          data: { roles: ['SuperAdmin'] }
      },
      {
        path: 'add-location',
        loadComponent: () =>
          import('./super-admin/components/add-location/add-location').then(
            m => m.AddLocation
          ),
          canActivate: [RoleGuard],
          data: { roles: ['SuperAdmin'] }
      },
      {
        path: 'view-profile',
        loadComponent: () =>
          import('./super-admin/components/view-profile/view-profile').then(
            m => m.ViewProfile
          ),
          canActivate: [RoleGuard],
          data: { roles: ['SuperAdmin'] }
      },
      {
        path: 'view-events',
        loadComponent: () =>
          import('./super-admin/components/veiw-events/view-events').then(
            m => m.Events
          ),
          canActivate: [RoleGuard],
          data: { roles: ['SuperAdmin'] }
      },
      {
        path: 'view-all-events',
        loadComponent: () =>
          import('./super-admin/components/view-all-events/view-all-events').then(
            m => m.ViewAllEvents
          ),
          canActivate: [RoleGuard],
          data: { roles: ['SuperAdmin'] }
      },
      {
        path: 'view-admin',
        loadComponent: () =>
          import('./super-admin/components/view-admin/view-admin').then(
            m => m.ViewAdmin
          ),
          canActivate: [RoleGuard],
          data: { roles: ['SuperAdmin'] }
      },
      {
        path: 'events/edit/:id',
        loadComponent: () => import('./super-admin/components/events-edit/events-edit').then(
          m => m.EventEdit 
        ),
        canActivate: [RoleGuard],
        data: { roles: ['SuperAdmin'] }
      },
      {
        path: 'view-organizer',
        loadComponent: () =>
          import('./super-admin/components/view-organizer/view-organizer').then(
            m => m.ViewOrganizer
          ),
          canActivate: [RoleGuard],
          data: { roles: ['SuperAdmin'] }
      },
      {
        path: 'view-locations',
        loadComponent: () =>
          import('./super-admin/components/view-locations/view-locations').then(
            m => m.ViewLocations
          ),
          canActivate: [RoleGuard],
          data: { roles: ['SuperAdmin'] }
      }, 
      {
        path: 'location/edit/:id',
        loadComponent: () =>
          import('./super-admin/components/location-edit/location-edit').then(
            m => m.LocationEdit
          ),
          canActivate: [RoleGuard],
          data: { roles: ['SuperAdmin'] }
      },
      {
        path: 'organizer/edit/:id',
        loadComponent: () =>
          import('./super-admin/components/organizer-edit/organizer-edit').then(
            m => m.EditOrganizerComponent 
          ),
          canActivate: [RoleGuard],
          data: { roles: ['SuperAdmin'] }
      },
      {
        path: 'edit-profile/:id',
        loadComponent: () =>
          import('./super-admin/components/profile-edit/profile-edit').then(
            m => m.EditProfile
          ),
          canActivate: [RoleGuard],
          data: { roles: ['SuperAdmin'] }
      }
      
      
    ]
  },

  // Admin Dashboard with child routes
  {
    path: 'admin-dashboard',
    loadComponent: () =>
      import('./admin/admin-dashboard/admin-dashboard').then(
        m => m.AdminDashboard
      ),
      canActivate: [RoleGuard],
      data: { roles: ['Admin'] },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./admin/components/admin-dashboard-home/admin-dashboard-home').then(
            m => m.AdminDashboardHome
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Admin'] }
      },
      {
        path: 'admin-view-locations',
        loadComponent: () =>
          import('./admin/components/view-locations/view-locations').then(
            m => m.ViewLocations
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Admin'] }
      },
      {
        path: 'admin-view-organizer',
        loadComponent: () =>
          import('./admin/components/view-organizer/view-organizer').then(
            m => m.ViewOrganizer
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Admin'] }
      },
      {
        path: 'admin-view-admin',
        loadComponent: () =>
          import('./admin/components/view-admin/view-admin').then(
            m => m.ViewAdmin
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Admin'] }
      },
      {
        path: 'admin-view-events',
        loadComponent: () =>
          import('./admin/components/veiw-events/view-events').then(
            m => m.Events
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Admin'] }
      },
      {
        path: 'admin-view-all-events',
        loadComponent: () =>
          import('./admin/components/view-all-events/view-all-events').then(
            m => m.ViewAllEvents
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Admin'] }
      },
      {
        path: 'admin/event/edit/:id',
        loadComponent: () =>
          import('./admin/components/events-edit/events-edit').then(
            m => m.EventEdit
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Admin'] }
      },
      {
        path: 'admin/location/edit/:id',
        loadComponent: () =>
          import('./admin/components/location-edit/location-edit').then(
            m => m.LocationEdit
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Admin'] }
      },
      {
        path: 'admin-view-profile',
        loadComponent: () =>
          import('./admin/components/view-profile/view-profile').then(
            m => m.ViewProfile
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Admin'] }
      },{
        path: 'edit-profile/:id',
        loadComponent: () =>
          import('./admin/components/profile-edit/profile-edit').then(
            m => m.EditProfile
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Admin'] }
      }
      
    ]
  },



  // Organizer Dashboard with child routes
  {
    path: 'organizer-dashboard',
    loadComponent: () =>
      import('./organizer/organizer-dashboard/organizer-dashboard').then(
        m => m.OrganizerDashboard
      ),
      canActivate: [RoleGuard],
      data: { roles: ['Organizer'] },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./organizer/components/organizer-dashboard-home/organizer-dashboard-home').then(
            m => m.OrganizerDashboardHome
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Organizer'] }
      },
      {
        path: 'organizer/host-event',
        loadComponent: () =>
          import('./organizer/components/hostevent/hostevent').then(
            m => m.Hostevent
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Organizer'] }
      },
      {
        path: 'organizer/view-events',
        loadComponent: () =>
          import('./organizer/components/org-view-events/events').then(
            m => m.OrgViewEvents
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Organizer'] }
      },
      {
        path: 'organizer/view-locations',
        loadComponent: () =>
          import('./organizer/components/org-view-locations/view-locations').then(
            m => m.OrgViewLocations
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Organizer'] }
      },
      {
        path: 'organizer/view-profile',
        loadComponent: () =>
          import('./organizer/components/view-profile/view-profile').then(
            m => m.ViewProfile
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Organizer'] }
      },
      {
        path: 'organizer/view-feedbacks',
        loadComponent: () =>
          import('./organizer/components/view-feedbacks/view-feedbacks').then(
            m => m.ViewFeedbacks
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Organizer'] }
      },
      {
        path: 'organizer/my-events',
        loadComponent: () =>
          import('./organizer/components/myevents/myevents').then(
            m => m.Myevents  
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Organizer'] }
      },
      {
        path: 'organizer/update/:id',
        loadComponent: () =>
          import('./organizer/components/organizer-update/organizer-update').then(
            m => m.OrganizerUpdate
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Organizer'] }
      },
      {
        path: 'organizer/event/edit/:id',
        loadComponent: () =>
          import('./organizer/components/event-edit/event-edit').then(
            m => m.EventEdit
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Organizer'] }
      },{
        path: 'edit-profile/:id',
        loadComponent: () =>
          import('./organizer/components/profile-edit/profile-edit').then(
            m => m.EditProfile
          ),
          canActivate: [RoleGuard],
          data: { roles: ['Organizer'] }
      }
      
    ]
  },

  // User Dashboard with child routes

  {
    path: 'user/dashboard',
    loadComponent: () =>
      import('./user/user-dashboard/user-dashboard').then(
        m => m.UserDashboard
      ),
      canActivate: [RoleGuard],
      data: { roles: ['RegisteredUser'] },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./user/components/user-dashboard-home/user-dashboard-home').then(
            m => m.UserDashboardHome
          ),
          canActivate: [RoleGuard],
          data: { roles: ['RegisteredUser'] }
      },
      {
        path: 'edit-profile/:id',
        loadComponent: () =>
          import('./user/components/profile-edit/profile-edit').then(
            m => m.EditProfile
          ),
          canActivate: [RoleGuard],
          data: { roles: ['RegisteredUser'] }
      },
      {
        path: 'user/view-profile',
        loadComponent: () =>
          import('./user/components/view-profile/view-profile').then(
            m => m.ViewProfile
          ),
          canActivate: [RoleGuard],
          data: { roles: ['RegisteredUser'] }
      },
      {
        path: 'user/my-tickets',
        loadComponent: () =>
          import('./user/components/mytickets/mytickets').then(
            m => m.Mytickets
          ),
          canActivate: [RoleGuard],
          data: { roles: ['RegisteredUser'] }
      },
      {
        path: 'feedbacks',
        loadComponent: () =>
          import('./user/components/feedbacks/feedbacks').then(
            m => m.Feedbacks
          ),
          canActivate: [RoleGuard],
          data: { roles: ['RegisteredUser'] }
      }, 
      {
        path: 'view-feedbacks',
        loadComponent: () =>
          import('./user/components/view-feedback/view-feedback').then(
            m => m.ViewFeedback
          ),
          canActivate: [RoleGuard],
          data: { roles: ['RegisteredUser'] }
      },
      {
        path: 'user/events',
        loadComponent: () =>
          import('./user/components/event-card/event-card').then(
            m => m.EventCard
          ),
          canActivate: [RoleGuard],
          data: { roles: ['RegisteredUser'] }
      },  
      {
        path: 'user/tickets/:eventId',
        loadComponent: () =>
          import('./user/components/ticket-confirmation/ticket-confirmation').then(
            m => m.TicketConfirmation
          ),
          canActivate: [RoleGuard],
          data: { roles: ['RegisteredUser'] }
      },
      
    ]
  },


  // Auth routes
  {
    path: 'logout',
    loadComponent: () =>
      import('./auth/logout/logout').then(m => m.Logout)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./auth/register/register').then(m => m.RegisterComponent)
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./components/home/home').then(m => m.HomeComponent)
  },

  // Wildcard fallback
  {
    path: '**',
    redirectTo: 'home'
  }
];
