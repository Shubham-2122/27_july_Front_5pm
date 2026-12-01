import React, { useState } from 'react'
import {
    MDBBtn,
    MDBContainer,
    MDBCard,
    MDBCardBody,
    MDBInput,
    MDBCheckbox
}
    from 'mdb-react-ui-kit';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';

function Register() {

    const reidrect = useNavigate()

    const [user, setuser] = useState({
        id: "",
        name: "",
        email: "",
        password: "",
        status: ""
    })

    const getuser = (e) => {
        setuser({
            ...user,
            id: new Date().getTime().toString(),
            status: "unblock",
            [e.target.name]: e.target.value
        })
    }

    const getsubmituser = async (e) => {
        e.preventDefault()

        if (user.email == "" || user.password == "" || user.name == "") {
            toast.error("Pls Feild data")
            return false
        }

        try {
            const res = await axios.post("http://localhost:3000/users", user)
            console.log(res.data)
            setuser({
                id: "",
                name: "",
                email: "",
                password: "",
                status: ""
            })
            reidrect("/login")
            toast("User register successfully")
        } catch (error) {
            console.log(error)
            toast.error("APi Data not Found")
        }
    }

    return (
        <div>
            <MDBContainer fluid className='d-flex align-items-center justify-content-center bg-image'>
                <div className='mask gradient-custom-3'></div>
                <MDBCard className='m-5' style={{ maxWidth: '600px' }}>
                    <form action="" >
                        <MDBCardBody className='px-5'>
                            <h2 className="text-uppercase text-center mb-5">Create an account</h2>
                            <MDBInput value={user.name} onChange={getuser} name='name' wrapperClass='mb-4' label='Your Name' size='lg' id='form1' type='text' />
                            <MDBInput value={user.email} onChange={getuser} name='email' wrapperClass='mb-4' label='Your Email' size='lg' id='form2' type='email' />
                            <MDBInput value={user.password} onChange={getuser} name='password' wrapperClass='mb-4' label='Password' size='lg' id='form3' type='password' />

                            <p>
                                Already have Account <Link to="/login">Login</Link>
                            </p>

                            <MDBBtn onClick={getsubmituser} className='mb-4 w-100 gradient-custom-4' size='lg'>Register</MDBBtn>
                        </MDBCardBody>
                    </form>
                </MDBCard>
            </MDBContainer>
        </div>
    )
}

export default Register