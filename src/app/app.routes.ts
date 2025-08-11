import { Routes } from '@angular/router';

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
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./super-admin/components/dashboard-home/dashboard-home').then(
            m => m.DashboardHome
          )
      },
      {
        path: 'register-admin',
        loadComponent: () =>
          import('./super-admin/components/register-admin/register-admin').then(
            m => m.RegisterAdmin
          )
      },
      {
        path: 'register-organizer',
        loadComponent: () =>
          import('./super-admin/components/register-organizer/register-organizer').then(
            m => m.RegisterOrganizer
          )
      },
      {
        path: 'add-location',
        loadComponent: () =>
          import('./super-admin/components/add-location/add-location').then(
            m => m.AddLocation
          )
      },
      {
        path: 'view-profile',
        loadComponent: () =>
          import('./super-admin/components/view-profile/view-profile').then(
            m => m.ViewProfile
          )
      },
      {
        path: 'view-events',
        loadComponent: () =>
          import('./super-admin/components/veiw-events/view-events').then(
            m => m.Events
          )
      },
      {
        path: 'view-all-events',
        loadComponent: () =>
          import('./super-admin/components/view-all-events/view-all-events').then(
            m => m.ViewAllEvents
          )
      },
      {
        path: 'view-admin',
        loadComponent: () =>
          import('./super-admin/components/view-admin/view-admin').then(
            m => m.ViewAdmin
          )
      },
      {
        path: 'events/edit/:id',
        loadComponent: () => import('./super-admin/components/events-edit/events-edit').then(
          m => m.EventEdit 
        )
      },
      {
        path: 'view-organizer',
        loadComponent: () =>
          import('./super-admin/components/view-organizer/view-organizer').then(
            m => m.ViewOrganizer
          )
      },
      {
        path: 'view-locations',
        loadComponent: () =>
          import('./super-admin/components/view-locations/view-locations').then(
            m => m.ViewLocations
          )
      }, 
      {
        path: 'location/edit/:id',
        loadComponent: () =>
          import('./super-admin/components/location-edit/location-edit').then(
            m => m.LocationEdit
          )
      },
      {
        path: 'organizer/edit/:id',
        loadComponent: () =>
          import('./super-admin/components/organizer-edit/organizer-edit').then(
            m => m.EditOrganizerComponent 
          )
      },
      {
        path: 'edit-profile/:id',
        loadComponent: () =>
          import('./super-admin/components/profile-edit/profile-edit').then(
            m => m.EditProfile
          )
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
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./admin/components/admin-dashboard-home/admin-dashboard-home').then(
            m => m.AdminDashboardHome
          )
      },
      {
        path: 'admin-view-locations',
        loadComponent: () =>
          import('./admin/components/view-locations/view-locations').then(
            m => m.ViewLocations
          )
      },
      {
        path: 'admin-view-organizer',
        loadComponent: () =>
          import('./admin/components/view-organizer/view-organizer').then(
            m => m.ViewOrganizer
          )
      },
      {
        path: 'admin-view-admin',
        loadComponent: () =>
          import('./admin/components/view-admin/view-admin').then(
            m => m.ViewAdmin
          )
      },
      {
        path: 'admin-view-events',
        loadComponent: () =>
          import('./admin/components/veiw-events/view-events').then(
            m => m.Events
          )
      },
      {
        path: 'admin-view-all-events',
        loadComponent: () =>
          import('./admin/components/view-all-events/view-all-events').then(
            m => m.ViewAllEvents
          )
      },
      {
        path: 'admin/event/edit/:id',
        loadComponent: () =>
          import('./admin/components/events-edit/events-edit').then(
            m => m.EventEdit
          )
      },
      {
        path: 'admin/location/edit/:id',
        loadComponent: () =>
          import('./admin/components/location-edit/location-edit').then(
            m => m.LocationEdit
          )
      },
      {
        path: 'admin-view-profile',
        loadComponent: () =>
          import('./admin/components/view-profile/view-profile').then(
            m => m.ViewProfile
          )
      },{
        path: 'edit-profile/:id',
        loadComponent: () =>
          import('./admin/components/profile-edit/profile-edit').then(
            m => m.EditProfile
          )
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
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./organizer/components/organizer-dashboard-home/organizer-dashboard-home').then(
            m => m.OrganizerDashboardHome
          )
      },
      {
        path: 'organizer/host-event',
        loadComponent: () =>
          import('./organizer/components/hostevent/hostevent').then(
            m => m.Hostevent
          )
      },
      {
        path: 'organizer/view-events',
        loadComponent: () =>
          import('./organizer/components/org-view-events/events').then(
            m => m.OrgViewEvents
          )
      },
      {
        path: 'organizer/view-locations',
        loadComponent: () =>
          import('./organizer/components/org-view-locations/view-locations').then(
            m => m.OrgViewLocations
          )
      },
      {
        path: 'organizer/view-profile',
        loadComponent: () =>
          import('./organizer/components/view-profile/view-profile').then(
            m => m.ViewProfile
          )
      },
      {
        path: 'organizer/view-feedbacks',
        loadComponent: () =>
          import('./organizer/components/view-feedbacks/view-feedbacks').then(
            m => m.ViewFeedbacks
          )
      },
      {
        path: 'organizer/my-events',
        loadComponent: () =>
          import('./organizer/components/myevents/myevents').then(
            m => m.Myevents  
          )
      },
      {
        path: 'organizer/update/:id',
        loadComponent: () =>
          import('./organizer/components/organizer-update/organizer-update').then(
            m => m.OrganizerUpdate
          )
      },
      {
        path: 'organizer/event/edit/:id',
        loadComponent: () =>
          import('./organizer/components/event-edit/event-edit').then(
            m => m.EventEdit
          )
      },{
        path: 'edit-profile/:id',
        loadComponent: () =>
          import('./organizer/components/profile-edit/profile-edit').then(
            m => m.EditProfile
          )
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
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./user/components/user-dashboard-home/user-dashboard-home').then(
            m => m.UserDashboardHome
          )
      },
      {
        path: 'edit-profile/:id',
        loadComponent: () =>
          import('./user/components/profile-edit/profile-edit').then(
            m => m.EditProfile
          )
      },
      {
        path: 'user/view-profile',
        loadComponent: () =>
          import('./user/components/view-profile/view-profile').then(
            m => m.ViewProfile
          )
      },
      {
        path: 'user/my-tickets',
        loadComponent: () =>
          import('./user/components/mytickets/mytickets').then(
            m => m.Mytickets
          )
      },
      {
        path: 'feedbacks',
        loadComponent: () =>
          import('./user/components/feedbacks/feedbacks').then(
            m => m.Feedbacks
          )
      }, {
        path: 'view-feedbacks',
        loadComponent: () =>
          import('./user/components/view-feedback/view-feedback').then(
            m => m.ViewFeedback
          )
      },
      {
        path: 'user/events',
        loadComponent: () =>
          import('./user/components/event-card/event-card').then(
            m => m.EventCard
          )
      },  {
        path: 'user/tickets/:eventId',
        loadComponent: () =>
          import('./user/components/ticket-confirmation/ticket-confirmation').then(
            m => m.TicketConfirmation
          )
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
