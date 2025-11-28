
import { useDispatch, useSelector } from 'react-redux'
import type { NotificationType } from '../../redux/types'
import './notification.css'
import { getNotifications } from '../../redux/selectors/getNotif'
import { deleteNotif } from '../../redux/notificationSlice'
import { useEffect } from 'react'
interface Props {}

function Notification(props: Props) {
    const {} = props
    const notifications:NotificationType[]=useSelector(getNotifications)
    const dispatch=useDispatch()
    const handleDelete=(notification:NotificationType)=>{
        dispatch(deleteNotif(notification))
    }
    useEffect(()=>{
        setTimeout(() => {      
            notifications.map((notification:NotificationType)=>{
                dispatch(deleteNotif(notification))
            })
        }, 2000);
    },[notifications])
    return (
        <div className="Notifications">
            {notifications.map((notification:NotificationType)=>{
                return  <div key={notification.id}
            className={"alert alert-" + (notification.status) + " alert-dismissible fade show"} role="alert">
            <strong>{notification.message}</strong>
            <button type="button"
                className="btn-close"
                data-dismiss="alert"
                aria-label="Close"
                onClick={() => handleDelete(notification)}
            >
            {/* <span aria-hidden="true">×</span> */}
          </button>
        </div>
            })}
            
        </div>

    )
}

export default Notification
