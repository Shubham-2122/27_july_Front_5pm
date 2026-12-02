import React, { useEffect, useState } from 'react'
import Header from '../Coman/Header'
import PageHead from '../Coman/PageHead'
import {
    MDBBtn,
    MDBContainer,
    MDBCard,
    MDBCardBody,
    MDBInput,
    MDBCheckbox
}
    from 'mdb-react-ui-kit';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Editrofile() {

    const reidrect = useNavigate()

    useEffect(() => {
        fetchdata()
    }, [])

    const [edit, setedit] = useState({
        id: "",
        name: "",
        email: "",
        password: ""
    })

    const fetchdata = async () => {
        try {
            const res = await axios.get(`http://localhost:3000/users/${localStorage.getItem("Uid")}`)
            // console.log(res.data)
            setedit(res.data)
        } catch (error) {
            console.log(error)
            toast.error("Api Data not found")
        }
    }

    const getchange = (e) => {
        setedit({
            ...edit,
            [e.target.name]: e.target.value
        })
    }

    const getupdate = async (e) => {
        e.preventDefault()

        try {
            const res = await axios.put(`http://localhost:3000/users/${edit.id}`, edit)
            console.log(res.data)
            setedit({
                id: "",
                name: "",
                email: "",
                password: ""
            })
            localStorage.setItem("Uname",edit.name)
            reidrect("/")
        } catch (error) {
            console.log(error)
            toast.error("Api Data Not Found")
        }
    }


    return (
        <div>
            <Header />
            <PageHead title="Edit Profile" list="EditProfile" />
            <MDBContainer fluid className='d-flex align-items-center justify-content-center bg-image'>
                <div className='mask gradient-custom-3'></div>
                <MDBCard className='m-5' style={{ maxWidth: '600px' }}>
                    <form onSubmit={getupdate} action="" >
                        <MDBCardBody className='px-5'>
                            <h2 className="text-uppercase text-center mb-5">Profile user edit</h2>
                            <MDBInput value={edit.name} onChange={getchange} name='name' wrapperClass='mb-4' label='Your Name' size='lg' id='form1' type='text' />
                            <MDBInput value={edit.email} onChange={getchange} name='email' wrapperClass='mb-4' label='Your Email' size='lg' id='form2' type='email' />
                            <MDBInput value={edit.password} onChange={getchange} name='password' wrapperClass='mb-4' label='Password' size='lg' id='form3' type='password' />


                            <MDBBtn className='mb-4 w-100 gradient-custom-4' size='lg'>Update Profile</MDBBtn>
                        </MDBCardBody>
                    </form>
                </MDBCard>
            </MDBContainer>
        </div>
    )
}

export default Editrofile