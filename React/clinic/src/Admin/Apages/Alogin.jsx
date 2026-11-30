import React, { useEffect, useState } from 'react'
import {
    MDBBtn,
    MDBContainer,
    MDBRow,
    MDBCol,
    MDBCard,
    MDBCardBody,
    MDBInput,
    MDBIcon
}
    from 'mdb-react-ui-kit';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function Alogin() {

    const redirect = useNavigate()

    useEffect(()=>{
        if(localStorage.getItem("Aid")){
            redirect("/dash")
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

            const res = await axios.get(`http://localhost:3000/admin?email=${email}`)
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

            localStorage.setItem("Aid",admin.id)
            localStorage.setItem("Aname",admin.name)
            toast.success("Admin login Success")
            redirect("/dash")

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

                        <form action="" onSubmit={getlogin}>
                            <MDBCard className='bg-dark text-white my-5 mx-auto' style={{ borderRadius: '1rem', maxWidth: '400px' }}>
                                <MDBCardBody className='p-5 d-flex flex-column align-items-center mx-auto w-100'>

                                    <h2 className="fw-bold text-light mb-2 text-uppercase">Login</h2>
                                    <p className="text-white-50 mb-5">Please enter your login and password!</p>

                                    <MDBInput value={form.email} onChange={getchange} name='email' wrapperClass='mb-4 mx-5 w-100' labelClass='text-white' label='Email address' id='formControlLg' type='email' size="lg" />
                                    <MDBInput value={form.password} name='password' onChange={getchange} wrapperClass='mb-4 mx-5 w-100' labelClass='text-white' label='Password' id='formControlLg' type='password' size="lg" />


                                    <MDBBtn outline className='mx-2 px-5 text-light' color='white' size='lg'>
                                        Login
                                    </MDBBtn>

                                    <div>
                                        <p className="mb-0">Don't have an account? <a href="#!" class="text-white-50 fw-bold">Sign Up</a></p>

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

export default Alogin