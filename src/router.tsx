import { createBrowserRouter } from 'react-router-dom'
import Layout from './Layout'
import Home from './pages/Home'

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: '*', lazy: () => import('./pages/NotFound').then((m) => ({ Component: m.default })) },
    ],
  },
])
