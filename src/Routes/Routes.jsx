
import {
  createBrowserRouter,

} from "react-router";
import MainLayouts from "../pages/MainLayouts";
import ErrorPage from "../pages/ErrorPage";
import Home from "../pages/Home";
import AuthLayout from "../pages/AuthLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AllPlantsTable from '../pages/AllPlantsTable';
import AddPlantForm from '../pages/AddPlantForm';
import PlantCard from '../pages/PlantCard';
import EditPlants from '../pages/EditPlants';
import PlantDetailCard from '../pages/PlantDetailCard';
import PrivateRoute from '../provider/PrivateRoute';



export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayouts,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        path: "/",
        loader: () => fetch('https://b11-a10-server.vercel.app/plants'),
        Component: Home,
      },
      {
        path: '/allplants',
        loader: () => fetch('https://b11-a10-server.vercel.app/plants'),
        Component: AllPlantsTable,
      },
      {
        path: '/addplants',
        element: <PrivateRoute> <AddPlantForm></AddPlantForm> </PrivateRoute>
      },
      {
        path: '/myplants',
        loader: () => fetch('https://b11-a10-server.vercel.app/plants'),
        element: <PrivateRoute> <PlantCard></PlantCard> </PrivateRoute>
      },
      {
        path: '/myplants/:id',
        loader: ({ params }) => fetch(`https://b11-a10-server.vercel.app/plants/${params.id}`),
        element: <PrivateRoute> <EditPlants></EditPlants></PrivateRoute>
      },
      {
        path: '/plantdetails/:id',
        loader: ({ params }) => fetch(`https://b11-a10-server.vercel.app/plants/${params.id}`),
        element: <PrivateRoute> <PlantDetailCard></PlantDetailCard></PrivateRoute>
      }
    ]
  },
  {
    path: '/auth',
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: '/auth/login',
        element: <Login></Login>,
      },
      {
        path: '/auth/register',
        element: <Register></Register>
      },
    ]
  }

]);