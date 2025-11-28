import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getUsers } from './redux/selectors/getUsers'
import type { User } from './redux/types'
import { addUser, deleteUser } from './redux/userSlice'
import Notification from './components/notification/Notification'
import { addNotif, deleteNotif } from './redux/notificationSlice'
import AddUser from './components/AddUser'

function App() {

  const users:User[]=useSelector(getUsers)
  const dispatch=useDispatch();

const [addUser,setModalAdd]=useState(false)
const handleDelete=(event:any)=>{
  event.preventDefault()
  const id =event.target.value;
  dispatch(deleteUser(id))
    dispatch(addNotif({
      id:Date.now(),
      title:"Suppression",
      message:"Suppression effectuée avec succès",
      status:"danger"
    }))
}
const handleAddUser=()=>{
  setModalAdd(true)
}

console.log(addUser);

  return (
    <>
    <div className="container">
        
          <button className='btn btn-primary float-end' onClick={handleAddUser}>Add user</button>
       
        {addUser && <AddUser hanldeCloseModal={setModalAdd}/>}
      <div className="table-responsive">
        <h1 className='text-primary'>Liste des users</h1>
        <table className="table ">
          <thead className='text-center'>
            <tr>
              <th className="bg-success">N°</th>
              <th className="bg-success">Nom</th>
              <th className="bg-success">Prenom</th>
              <th className="bg-success">Adresse</th>
              <th className="bg-success">Action</th>
            </tr>
          </thead>
          <tbody>
          {users.map((user:User,index:number)=>{
            return  <tr key={user.id}>
                  <td>{index+1}</td>
                  <td>{user.nom}</td>
                  <td>{user.prenom}</td>
                  <td>{user.adress}</td>
                  <td>
                     <button className='btn btn-danger' value={user.id} onClick={handleDelete}>Delete</button>
                </td>
              </tr>
          })}
          
          </tbody>
        </table>
      </div>
      <Notification/>
    </div>
    </>
  )
}

export default App
