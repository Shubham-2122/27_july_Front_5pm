import React, { useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

function Header() {

      const redirect = useNavigate()

    useEffect(()=>{
     if(!localStorage.getItem("Uid")) {
        redirect("/Ulogin")
     }  
    })

    const alogout=()=>{
        localStorage.removeItem("Uid")
        localStorage.removeItem("Uname")
        toast.success("Users logout Successfully")
        redirect("/login")
    }

    return (
        <div>
            <header id="header" className="header fixed-top">
                
                <div className="branding d-flex align-items-cente">
                    <div className="container position-relative d-flex align-items-center justify-content-between">
                        <a href="index.html" className="logo d-flex align-items-center">
                            {/* Uncomment the line below if you also wish to use an image logo */}
                            {/* <img src="assets/img/logo.webp" alt=""> */}
                            <h1 className="sitename">Clinic</h1>
                        </a>
                        <nav id="navmenu" className="navmenu">
                            <ul>
                                <li><NavLink to="/" className="">Home</NavLink></li>
                                <li><NavLink to="/about" >About</NavLink></li>
                                <li><NavLink to="/department" >Departments</NavLink></li>
                                <li><NavLink to="/service" >Services</NavLink></li>
                                <li><NavLink to="/doctors" >Doctors</NavLink></li>
                                <li className="dropdown"><a href="#"><span>More Pages</span> <i className="bi bi-chevron-down toggle-dropdown" /></a>
                                    <ul>
                                        <li><NavLink to="/departmentdetails" >Department Details</NavLink></li>
                                        <li><NavLink to="/servicedetails" >Service Details</NavLink></li>
                                        <li><NavLink to="/appointment" >Appointment</NavLink></li>
                                       
                                    </ul>
                                </li>
                              
                                <li><NavLink to="/contact" >Contact</NavLink></li>
                                
                                    {
                                        (()=>{
                                            if(localStorage.getItem("Uid")){
                                                return(
                                                    <li><Link to="/edituser">Hello {localStorage.getItem("Uname")}</Link  ></li>
                                                )
                                            }
                                        })()
                                    }
                                    {
                                        (()=>{
                                            if(localStorage.getItem("Uid")){
                                                return(
                                                      <li><Link onClick={alogout}>Logout</Link></li>
                                                )
                                            }
                                            else{
                                                return(
                                                    <li><Link to="/login">login</Link  ></li>
                                                )
                                            }
                                        })()
                                    }
                            </ul>
                            <i className="mobile-nav-toggle d-xl-none bi bi-list" />
                        </nav>
                    </div>
                </div>
            </header>

        </div>
    )
}

export default Header