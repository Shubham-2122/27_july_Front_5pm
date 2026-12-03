
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

import AHeader from '../Acoman/AHeader'
import APageHead from '../Acoman/APageHead'
import useGetAPI from '../../customData/useGetAPI'

function UserManage() {

    const { data, fetchdata } = useGetAPI("http://localhost:3000/users")

    const [users, setUsers] = useState([])
    const [loadingId, setLoadingId] = useState(null)

    useEffect(() => {
        fetchdata()
    }, [])

    useEffect(() => {
        if (data) {
            setUsers(data)
        }
    }, [data])

    // Block / Unblock
    const changeStatus = async (id, currentStatus) => {

        // Prevent multiple clicks
        if (loadingId !== null) return

        const newStatus =
            currentStatus === "block" ? "unblock" : "block"

        try {

            setLoadingId(id)

            const response = await axios.patch(
                `http://localhost:3000/users/${id}`,
                {
                    status: newStatus
                }
            )

            setUsers(prevUsers =>
                prevUsers.map(user =>
                    user.id === id
                        ? { ...user, status: response.data.status }
                        : user
                )
            )

            toast.success(
                `User ${newStatus === "block" ? "Blocked" : "Unblocked"} Successfully!`,
                {
                    toastId: `status-${id}`,
                    autoClose: 2000
                }
            )

        } catch (error) {

            console.log(error)

            toast.error("Status Update Failed!", {
                toastId: `error-${id}`
            })

        } finally {
            setLoadingId(null)
        }
    }

    return (
        <div>
            <AHeader />
            <APageHead title="User Manage" />

            <div className="container">

                <table className="table table-dark">

                    <thead>
                        <tr className="text-center">
                            <th>#Id</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>

                        {users.map(user => (

                            <tr className="text-center" key={user.id}>

                                <th>{user.id}</th>

                                <td>{user.name}</td>

                                <td>{user.email}</td>

                                <td>
                                    <button
                                        className={`btn ${user.status === "block"
                                                ? "btn-danger"
                                                : "btn-success"
                                            }`}
                                        disabled={loadingId !== null}
                                        onClick={() =>
                                            changeStatus(user.id, user.status)
                                        }
                                    >
                                        {loadingId === user.id
                                            ? "Updating..."
                                            : user.status === "block"
                                                ? "Unblock"
                                                : "Block"
                                        }
                                    </button>
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>
        </div>
    )
}

export default UserManage
