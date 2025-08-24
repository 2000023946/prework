import '../css/showCreators.css'
import ContentCreator from '../components/contentCreator.jsx'
import { useNavigate } from 'react-router-dom'
import Remove from './remove.jsx'
import { useEffect } from 'react'
import { getCreators } from './fetch.jsx'
export default function(props){
    console.log(props, props.data)

    const navigator = useNavigate()

    useEffect(() =>{
        props.propsSetter((oldProps) => ({...oldProps, 'isView':false}))
        props.propsSetter((oldProps) => ({...oldProps, 'remove':false}))
        props.propsSetter((oldProps) => ({...oldProps, 'selectedIndex':-1}))
        if (props.props.data.length == 0){
            getCreators().then((data) =>{
                console.log(data, 'all creators')
                props.propsSetter((oldProps) => ({...oldProps, 'data':data ? data : []}))
            })
        }
    }, []) 


    const handleAdd = (event) =>{
        navigator('/add')
    }


    return (
        <div className="show">
           { props.props && props.props.remove && props.props.remove == true && <Remove {...props}/>}
            <div className='show-addButton' onClick={handleAdd}>Add</div>
            <div className='show-container'>
                <div className='show-cards'>
                    {props.props && props.props.data.map((item, index) =>{
                        return <ContentCreator key={index} props={props} index={index}/>
                    })}
                </div>
            </div>
        </div>
    )
}
