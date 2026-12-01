import React, { useEffect, useState } from 'react'
import {
    MDBBtn,
    MDBContainer,
    MDBRow,
    MDBCol,
    MDBCard,
    MDBCardBody,
    MDBInput,
    MDBIcon,
    MDBCheckbox
}
    from 'mdb-react-ui-kit';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';

export default function Login() {

       const redirect = useNavigate()

    useEffect(()=>{
        if(localStorage.getItem("Uid")){
            redirect("/")
        }
    },[])

    const [form,setform]= useState({
        email:"",
        password:""
    })

    const getchange=(e)=>{
        setform({
            ...form,
            [e.target.name]:e.target.value
        })
    }

    const getlogin=async(e)=>{
        e.preventDefault()

        if(form.email == "" || form.password == ""){
            console.log("Pls Feild Data first")
            toast.error("Pls Feild Data first")
            return false
        }

        try {

            const {email,password} = form

            const res = await axios.get(`http://localhost:3000/users?email=${email}`)
            // console.log(res.data)

            // email check
            if(res.data.length === 0){
                console.log("Email Does Not Match")
                toast.error("Email Does Not Match")
                return false
            }

            // password check
            const admin = res.data[0]
            console.log(admin)
            
            if(admin.password !== password){
                console.log("Password Does Not match")
                 toast.error("Password Does Not match")
                return false
            }

            if(admin.status === "block"){
                toast.error("Acoount has been block")
                return false
            }

            localStorage.setItem("Uid",admin.id)
            localStorage.setItem("Uname",admin.name)
            toast.success("Users login Success")
            redirect("/")

        } catch (error) {
            console.log("Api Data not Found",error)
            toast.error("Api Data not Found")
        }
    }

    return (
        <div>
            <MDBContainer fluid>

                <MDBRow className='d-flex justify-content-center align-items-center h-100'>
                    <MDBCol col='12'>

                        <form action="">
                            <MDBCard className='bg-white my-5 mx-auto' style={{ borderRadius: '1rem', maxWidth: '500px' }}>
                                <MDBCardBody className='p-5 w-100 d-flex flex-column'>

                                    <h2 className="fw-bold mb-2 text-center">Sign in</h2>
                                    <p className="text-white-50 mb-3">Please enter your login and password!</p>

                                    <MDBInput value={form.email} name='email' onChange={getchange} wrapperClass='mb-4 w-100' label='Email address' id='formControlLg' type='email' size="lg" />
                                    <MDBInput value={form.password} name='password' onChange={getchange} wrapperClass='mb-4 w-100' label='Password' id='formControlLg' type='password' size="lg" />



                                    <MDBBtn onClick={getlogin} size='lg'>
                                        Login
                                    </MDBBtn>

                                    <hr className="my-4" />
                                    <div>
                                        <p className="mb-0">Don't have an account? <Link to="/newuser" class=" fw-bold">Sign Up</Link></p>

                                    </div>

                                </MDBCardBody>
                            </MDBCard>
                        </form>

                    </MDBCol>
                </MDBRow>

            </MDBContainer>
        </div>
    )
}
