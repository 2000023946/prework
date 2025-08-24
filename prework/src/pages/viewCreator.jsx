import '../css/viewCreator.css'
import { useNavigate } from 'react-router-dom'
import Remove from './remove.jsx'
import { useLocation } from 'react-router-dom'
export default function(props){

    console.log(props)

    let current = {'name':'', 'image':'', 'url':'', 'description':''}
    if (props.props.selectedIndex >= 0) current = props.props.data[props.props.selectedIndex]


    console.log(props, 'view', 'current', current)

    const navigator = useNavigate()

    const handleRoute = (event) =>{
        if (event.target.dataset['route'] == '/')props.propsSetter((oldProps) => ({...oldProps, 'isView':false}))
        navigator(event.target.dataset['route'])
    }

    const handleEdit = (event) =>{
        const id = 2234234
        // props.propsSetter((oldProps) => ({...oldProps, 'selectedIndex':index}))
        console.log(props.props.selectedIndex, 'editing')
        navigator(event.target.dataset['route'])
    }

    const handleRemove = (event) =>{
        const id = 2234234
        props.propsSetter((oldProps) => ({...oldProps, 'remove':true}))
    }

    return (
        <div className="view">
            <div className='view-rest' data-route={'/'} onClick={handleRoute}>View Other Creators</div>
            { props.props && props.props.remove && props.props.remove == true && <Remove {...props}/>}
            <div className="view-container">
                <div className="view-image-container">
                    <img src={current.image} className="view-image"/>
                </div>
                <div className="view-info-container">
                    <div className="view-name">
                        <div id="view-name" className='view-info-label'>{current.name}</div>
                    </div>
                    <div className='view-info-section'>
                        <div className="view-desc">
                            <div className='view-info-label'>Descritpion For Creator</div>
                            {current.description}
                        </div>
                        <div className="view-url">
                            <div className='view-info-label'>URL For Creator</div>
                            {current.url}
                        </div>
                        <div className='view-buttons'>
                            <div className='view-edit' data- data-route={'/edit/1234'} onClick={handleEdit}>EDIT</div>
                            <div className='view-remove'  onClick={handleRemove}>REMOVE</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}