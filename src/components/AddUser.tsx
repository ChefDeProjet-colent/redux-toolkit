import React from 'react'
import { Button, Modal } from 'react-bootstrap'
import { useDispatch } from 'react-redux';
import type { User } from '../redux/types';
import { addUser } from '../redux/userSlice';
import { addNotif } from '../redux/notificationSlice';

interface Props { 
    hanldeCloseModal:(bool:boolean)=>void
}

function AddUser(props: Props) {
    const { hanldeCloseModal} = props
    const dispatch = useDispatch();

    
    const handleSubmit = (event: any) => {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);

        const data = Object.fromEntries(formData.entries());

        const user: User = {
            id: Date.now(),
            nom: data.nom as string,
            prenom: data.prenom as string,
            adress: data.adresse as string
        }

        dispatch(addUser(user))

        dispatch(addNotif({
            id: Date.now(),
            title: "Ajout",
            message: "Enregistrement effectué avec success",
            status: "success"
        }))

        hanldeCloseModal(true)
        // reset du formulaire
        event.currentTarget.reset();
    };
    return (
        <Modal show={true} centered={true} onHide={()=>hanldeCloseModal(false)}>
            <Modal.Header closeButton>
                <Modal.Title >Ajouter un user</Modal.Title>
            </Modal.Header><Modal.Body>
            <form action="" name='form' onSubmit={handleSubmit} className='p-2'>
                    <div className="form-group col-md-4">
                        <label htmlFor="nom" className="form-label">Nom</label>
                        <input type="text" name="nom" id="nom" className='form-control m-2' />
                    </div>
                    <div className="form-group col-md-4">
                        <label htmlFor="prenom" className="form-label">Prénom</label>
                        <input type="text" name="prenom" id="prenom" className='form-control m-2' />
                    </div>
                    <div className="form-group col-md-4">
                        <label htmlFor="adresse" className="form-label">Adresse</label>
                        <input type="text" name="adresse" id="adresse" className='form-control m-2' />
                    </div>
                    <button  className='btn btn-danger' onClick={()=>hanldeCloseModal(false)}>annuler</button>
                    <button type='submit' className='btn btn-primary'>Ajouter</button>
                </form>
            </Modal.Body>
        </Modal>
    )
}

export default AddUser
