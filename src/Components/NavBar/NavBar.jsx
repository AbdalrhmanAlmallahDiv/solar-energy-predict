import React from 'react'
import './NavBar.css'
import { NavLink, useNavigate } from 'react-router-dom';

const NavBar = ({logo,items,login,register}) => {
    
    const navigate = useNavigate();
  const handleLoginClick = () => {
    navigate('/login');
  }
  const handleRegisterClick = () => {
    navigate('/register');
  }
  return (
    <>
        <nav className="navbar">
            <div className="navbar-logo">
                <h2>{logo}</h2>
            </div>
            <div>
            <ul className="navbar-items">
                {items?.map((item,index)=>(
                    <li key={index}>
                      <NavLink 
                        to={item?.url} 
                        className={({ isActive }) => 
                         isActive ? "active" : "" }>
                         {item?.icon} {item?.content}
                      </NavLink>
                       </li>
                ))}
            </ul></div>
            <div className="login">
                {login?   <button onClick={handleLoginClick} className="login-button">{login}</button>:""}
                {register? <button onClick={handleRegisterClick} className="register-button">{register}</button>:"" }
            </div>
        </nav>
    </>
  )
}

export default NavBar