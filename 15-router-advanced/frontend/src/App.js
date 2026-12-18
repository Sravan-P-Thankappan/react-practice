
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HomePage from './pages/HomePage';
import EditEventPage from './pages/EditEventPage';
import EventDetailPage, { loader as eventDetailLoader, action as deleteAction } from './pages/EventDetailPage';
import NewEventPage, { action as newEventAction } from './pages/NewEventPage';
import RootLayout from './pages/RootLayout';
import EventsPage, { loader as eventLoader } from './pages/EventsPage';
import EventLayout from './pages/EventLayout';
import ErrorPage from './pages/ErrorPage';

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <RootLayout />,
      errorElement: <ErrorPage />,
      children: [
        { index: true, element: <HomePage /> },
        {
          path: 'events', // these url path are relative, not absolute (absolute path will be start with slash, /--path---)
          element: <EventLayout />,
          children: [
            {
              index: true, element: <EventsPage />,
              loader: eventLoader// loader function , which is invoked whenever this page is loaded
            },
            {
              path: ':id',
              id: 'event-id',
              loader: eventDetailLoader, // loader function will be available to it's all children
              children: [
                { index: true, element: <EventDetailPage />, action: deleteAction },
                { path: 'edit', element: <EditEventPage /> }
              ]
            },
            { path: 'new', element: <NewEventPage />, action: newEventAction },
          ]
        },


      ]
    }
  ])
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
