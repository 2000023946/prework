import '../css/addCreator.css'
import { useState } from 'react'
import { flushSync } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { addCreator, updateCreator } from './fetch'
export default function({props, propsSetter, name, description, url, image}){

    let index = props.selectedIndex;

    console.log(props)
    const navigator = useNavigate()

    const [formData, setFormData] = useState({
        name: name || "",            // default to empty string
        url: url || "",
        description: description || "",
        image: image || ""
    })
    const [errorMsg, setErrorMsg] = useState({
        'name':'',
        'url': '',
        'description':'',
        'image': ''
    })

    const handleUpdate = (event) =>{
        if (!event.target.dataset['name']) return
        const name = event.target.dataset['name']
        setFormData((oldData) =>({
            ...oldData,
            [name]: event.target.value
        }))
    }

    const handleSubmit = async (event) =>{
        let error = false

        if (!formData['name']) {
            setErrorMsg((oldMsg) => ({...oldMsg, 'name':'Enter Name!'}))
            error = true
        }else setErrorMsg((oldMsg) => ({...oldMsg, 'name':''}))
      
        if (!formData['url']) {
            setErrorMsg((oldMsg) => ({...oldMsg, 'url':'Enter Url!'}))
            error = true
        }else setErrorMsg((oldMsg) => ({...oldMsg, 'url':''}))
      
        if (!formData['image']) {
            setErrorMsg((oldMsg) => ({...oldMsg, 'image':'Enter Image!'}))
            error = true
        }else setErrorMsg((oldMsg) => ({...oldMsg, 'image':''}))

        if (!formData['description']) {
            setErrorMsg((oldMsg) => ({...oldMsg, 'description':'Enter Description!'}))
            error = true
        }else setErrorMsg((oldMsg) => ({...oldMsg, 'description':''}))
        
        if (error) return
        console.log('making crud', 'index boolean', index >= 0, index)
        if (index >= 0){
            console.log('editing', formData)
            updateCreator(props.data[index].id, formData).then((data) =>{
                propsSetter((oldProps) => ({
                    ...oldProps,
                    data: oldProps.data.map((item, i) =>
                      i === index
                        ? {
                            ...item,
                            name: data.name,
                            image: data.image,
                            description: data.description,
                            url: data.url,
                            id: data.id
                          }
                        : item
                    )
                }))
            })
        }else{
            console.log('adding')
            addCreator(formData).then((data) =>{
                console.log(data, 'data for add')
                propsSetter((oldProps) => ({
                    ...oldProps,
                    data: [...oldProps.data, { 
                        name: data.name, 
                        image: data.image, 
                        description: data.description,
                        url: data.url ,
                        id: data.id
                    }]
                }))
            })

        }


        if (props.isView) navigator('/view/1234')
        else {
            navigator('/')
            flushSync(() => {
                propsSetter((oldProps) => ({ ...oldProps, selectedIndex: -1 }))
            })
        }
    }

    return (
        <div className='add'>
            <div className='add-title'>Enter Information of the Content Creator</div>
            <div className='add-container'>
                <div className="add-form-container">
                    <div className='add-Name'>
                        <div className='add-label-input'>Content Creator's Name</div>
                        <input className='add-input' data-name={'name'} onChange={handleUpdate} type="text" value={formData.name}/>
                        <div className='add-error-msg'>{errorMsg['name']}</div>
                    </div>
                    <div className='add-Description'>
                        <div className='add-label-input'>Content Creator's Description</div>
                        <input className='add-input' data-name={'description'} onChange={handleUpdate} type="text" value={formData.description}/>
                        <div className='add-error-msg'>{errorMsg['description']}</div>
                    </div>
                    <div className='add-URL'>
                        <div className='add-label-input'>Content Creator's URL</div>
                        <input  className='add-input' data-name={'url'} onChange={handleUpdate} type="text" value={formData.url}/>
                        <div className='add-error-msg'>{errorMsg['url']}</div>
                    </div>
                    <div className='add-Image'>
                        <div className='add-label-input'>Content Creator's Image</div>
                        <input  className='add-input' data-name={'image'} onChange={handleUpdate} type="text" value={formData.image}/>
                        <div className='add-error-msg'>{errorMsg['image']}</div>
                    </div>
                    <div className='add-Submit' onClick={handleSubmit}>
                        Submit
                    </div>
                </div>
            </div>
        </div>
    )
}