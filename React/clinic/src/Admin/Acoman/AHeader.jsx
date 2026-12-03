import React, { useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

function AHeader() {

    const redirect = useNavigate()

    useEffect(()=>{
     if(!localStorage.getItem("Aid")) {
        redirect("/alogin")
     }  
    })

    const alogout=()=>{
        localStorage.removeItem("Aid")
        localStorage.removeItem("Aname")
        toast.success("Admin logout Successfully")
        redirect("/alogin")
    }

    return (
        <div>
            <div>
                <header id="header" className="header fixed-top">

                    <div className="branding d-flex align-items-cente">
                        <div className="container position-relative d-flex align-items-center justify-content-between">
                            <NavLink to="/dash" className="logo d-flex align-items-center">
                                {/* Uncomment the line below if you also wish to use an image logo */}
                                {/* <img src="assets/img/logo.webp" alt=""> */}
                                <h1 className="sitename">DashBoard</h1>
                            </NavLink>
                            <nav id="navmenu" className="navmenu">
                                <ul>
                                    <li><NavLink to="/usermanage" className="">User Manage</NavLink></li>
                                    {/* <li><NavLink to="/about" >About</NavLink></li>
                                <li><NavLink to="/department" >Departments</NavLink></li> */}
                                    <li className="dropdown"><a href="#"><span>Services</span> <i className="bi bi-chevron-down toggle-dropdown" /></a>
                                        <ul>
                                            <li><NavLink to="/servicemange" >manage</NavLink></li>
                                            <li><NavLink to="/serviceadd" >Add form</NavLink></li>
                                        </ul>
                                    </li>
                                    <li className="dropdown"><a href="#"><span>Doctors</span> <i className="bi bi-chevron-down toggle-dropdown" /></a>
                                        <ul>
                                            <li><NavLink to="/doctorsmanage" >manage</NavLink></li>
                                            {/* <li><NavLink to="/serviceadd" >Add form</NavLink></li> */}
                                        </ul>
                                    </li>
                                   
                                    <li className="dropdown"><a href="#"><span>More Pages</span> <i className="bi bi-chevron-down toggle-dropdown" /></a>
                                        <ul>
                                            <li><NavLink to="/departmentdetails" >Department Details</NavLink></li>
                                            <li><NavLink to="/servicedetails" >Service Details</NavLink></li>
                                            <li><NavLink to="/appointment" >Appointment</NavLink></li>

                                        </ul>
                                    </li>

                                    {
                                        (()=>{
                                            if(localStorage.getItem("Aid")){
                                                return(
                                                    <li><Link>Hello {localStorage.getItem("Aname")}</Link  ></li>
                                                )
                                            }
                                        })()
                                    }
                                    {
                                        (()=>{
                                            if(localStorage.getItem("Aid")){
                                                return(
                                                      <li><Link onClick={alogout}>ALogout</Link></li>
                                                )
                                            }
                                            else{
                                                return(
                                                    <li><Link to="/alogin">Alogin</Link  ></li>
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
        </div>
    )
}

export default AHeader