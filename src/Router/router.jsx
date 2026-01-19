import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../components/Home/Home";
import AddMenu from "../components/Pages/AddMenu";



export  const router = createBrowserRouter([
  {
    path: "/",
    Component:MainLayout,
    children:[
        {
            index:true,
            Component:Home,
        },
        {
          path:'/addMenu',
          Component:AddMenu
        }
    ]
  },
]); 