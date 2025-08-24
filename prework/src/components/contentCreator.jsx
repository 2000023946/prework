/*
This component should contain the content 
creator's information (name, url, description, 
and imageURL (optional)) so it can be displayed on 
the main page. For example, you might want to create a
 Card file to organize a content creator's informatio
n on a card.
*/
import '../css/contentCreator.css'
import { useRef , useState} from 'react'
import { useNavigate } from 'react-router-dom'

export default function({props, index}){
    const Navigator = useNavigate()

    const dotsRef = useRef(null)


    const [isVisible, setIsVisible] = useState(false)


    const handleDotsAppear = (event) =>{
        if(!dotsRef.current) return
        dotsRef.current.style.opacity = '1'
    }
    const handleDotsDisappear = (event) =>{
        if(!dotsRef.current) return;
        dotsRef.current.style.opacity = '0'
        setIsVisible(false)
    } 
    const handleView = (event) => {
        if (event.target.dataset['dots']) return
        console.log('view index', index)
        props.propsSetter((oldProps) => ({...oldProps, 'isView':true, 'selectedIndex':index}))
        Navigator(`/view/${event.target.dataset['id']}`)
    }
    const toggleOptions = (event) => {
        setIsVisible(prev => !prev)
    }

    return (
        <div className="card" data-id={props.props.data[index].id} onClick={handleView} onMouseEnter={handleDotsAppear} onMouseLeave={handleDotsDisappear}>
            <img className="card-dots" data-dots="dots" onClick={toggleOptions} ref={dotsRef} src='dots.png' />
            {isVisible && <DotOptions props={props} index={index}/>}
            <img className="card-image" data-id={props.props.data[index].id} src= {props.props.data[index].image}/>
            <div className='card-info'>
                <div className='card-name' data-id={props.props.data[index].id} >{props.props.data[index].name}</div>
                <div className='card-description' data-id={props.props.data[index].id} >Description: {props.props.data[index].description}</div>
                <div className='card-url' data-id={props.props.data[index].id} > URL: {props.props.data[index].url}</div>
            </div>
        </div>
    )
}
function DotOptions({props, index}){
    console.log(props, 'remove', 'rops')
    const Navigator = useNavigate()
    const handleEdit = (event) =>{
        const id = 2234234
        props.propsSetter((oldProps) => ({...oldProps, 'selectedIndex':index}))
        Navigator(`/edit/${id}`)
    }
    const handleRemove = (event) =>{
        const id = 2234234
        // console.log(props, 'remove')
        props.propsSetter((oldProps) => ({...oldProps, 'selectedIndex':index}))
        props.propsSetter((oldProps) => ({...oldProps, 'remove':true}))
    }

    return (
        <div className='card-dot-options' data-name="options" data-dots="dots">
            <div className='card-dot-edit' data-dots="dots" onClick={handleEdit}>Edit</div>
            <div className='card-dot-remove' data-dots="dots" onClick={handleRemove}>Remove</div>
        </div>
    )
}
