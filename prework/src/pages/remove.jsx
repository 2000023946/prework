import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { deleteCreator } from './fetch'
export default function(props){

    const navigator = useNavigate()

    console.log(props.props.selectedIndex)

    const removeRef = useRef(null)

    const handleToggle = (event) =>{
        if (!removeRef.current) return
        removeRef.current.classList.toggle("hidden")
        if (event.target.dataset['remove'] == 1){
            console.log('remove the index', props.props.selectedIndex)
            deleteCreator(props.props.data[props.props.selectedIndex].id).then((data) =>{
                console.log(data, 'delted')//this is undefnied
            })
            props.propsSetter((oldProps) => ({
                ...oldProps,
                data: oldProps.data.filter((_, i) => i !== oldProps.selectedIndex),
                selectedIndex: -1,   // reset after removal (optional)
                remove: false
            }))
            if (props.props.isView){
                navigator('/')
            }
            props.propsSetter((oldProps) => ({...oldProps, 'isView':false}))
        }
        props.propsSetter((oldProps) => ({...oldProps, 'remove':false}))
        props.propsSetter((oldProps) => ({...oldProps, 'selectedIndex':-1}))
    }

    return (
        <div className='card-remove' ref={removeRef}>
            <div className='card-remove-container'>
                <div className='card-remove-confirm-text'>Confirm Remove</div>
                <div className='card-remove-options'>
                    <div className='card-remove-cancel'  data-remove={0} onClick={handleToggle}>CANCEL</div>
                    <div className='card-remove-confirm'  data-remove={1} onClick={handleToggle}>CONFIRM</div>
                </div>
            </div>
        </div>
    )
}