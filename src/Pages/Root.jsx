import NavBar from "../Components/NavBar/NavBar";
import { ImHome } from "react-icons/im";
import { FaCircleInfo } from "react-icons/fa6";
import { GoProjectSymlink } from "react-icons/go";
import { Outlet } from "react-router-dom";

const Root = () => {
     const items = [
    {
      icon:<ImHome />,
      content: 'Home',
      url: '/'
    },
    {
      icon:<FaCircleInfo />,
      content: 'About Us',
      url: '/about'
    },
    {
      icon:<GoProjectSymlink />,
      content: 'Project',
      url: '/project'
    },
   
  ];
  return (
    <div> 
        <NavBar logo="Abd Alrhman Almallah" items={items} login={"Login"} register={"Register"} />
        <Outlet />
    </div>
  )
}

export default Root