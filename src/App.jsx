import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { toast, ToastContainer } from 'react-toastify';

const App = () => {
  const [user, setUser] = useState({});
  const [list, setList] = useState([]);

  const handleChange = (e) => {
    const {name , value} = e.target;
    setUser({...user, [name] : value});
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if(user.id){
      updateUser(user);
    } else {
      createUser(user);
    }

    setUser({});
    getAllUser();
  }

  const createUser = async(user) => {
    try {
      await axios.post('http://localhost:3000/user',user);
      toast.success("User Created.");
    } catch (error) {
      toast.error(error.message);
    }
  }

  const getAllUser = async() => {
    try {
      let res = await axios.get('http://localhost:3000/user');
      let data = await res.data;
      setList(data);
    } catch (error) {
      toast.error(error.message);
    }
  }

  const deleteUser = async(id) => {
    try {
      await axios.delete(`http://localhost:3000/user/${id}`);
      getAllUser();
      toast.success("User Deleted.");
    } catch (error) {
      toast.error(error.message);
    }
  }

  const handleEdit = (id) => {
    let data = list.find(item => item.id == id);
    setUser(data);
  }

  const updateUser = async(user) => {
    try {
      let id = user.id;
      delete user.id;
      let res = await axios.patch(`http://localhost:3000/user/${id}`,user);
      toast.success("User Updated.");
      getAllUser();
    } catch (error) {
      toast.error(error.message);
    }
  }

  useEffect(() => {
    getAllUser();
  },[setList]);

  return (
    <>
      <div className='container'>
        <div className='row justify-content-center mt-5'>
          <div className='col-md-4'>
            <form action="" method='post' onSubmit={handleSubmit}>
              <h2>Sign Up</h2>
              <div className='mb-3'>
                <label htmlFor="username" className='form-label'>Username</label>
                <input type="text" name='username' id='username' onChange={handleChange} value={user.username || ""} className='form-control' />
              </div>
              <div className='mb-3'>
                <label htmlFor="email" className='form-label'>Email</label>
                <input type="email" name='email' id='email' onChange={handleChange} value={user.email || ""} className='form-control' />
              </div>
              <div className='mb-3'>
                <label htmlFor="password" className='form-label'>Password</label>
                <input type="password" name='password' id='password' onChange={handleChange} value={user.password || ""} className='form-control' />
              </div>
              <button type='submit' className='btn btn-primary'>Sign Up</button>
            </form>
          </div>
        </div>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      <div className='container'>
        <div className='row justify-content-center mt-5'>
          <div className='col-md-6'>
            <table className='table table-hover table-striped table-bordered caption-top'>
              <caption>
                <h2>User Data</h2>
              </caption>
              <thead>
                <tr>
                  <th>Sr. No</th>
                  <th>Username</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {
                  list.map((value,index) => {
                    return (
                      <tr key={value.id}>
                        <td>{index + 1}</td>
                        <td>{value.username}</td>
                        <td>
                          <button type='button' className='btn btn-danger me-2' onClick={() => deleteUser(value.id)}>Delete</button>
                          <button type='button' className='btn btn-warning' onClick={() => handleEdit(value.id)}>Edit</button>
                        </td>
                      </tr>
                    )
                  })
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
