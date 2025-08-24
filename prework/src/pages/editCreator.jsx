import '../css/editCreator.css'
import AddCreator from './AddCreator.jsx'
export default function(props){
    const index = props.props['selectedIndex']

    const data = {'name': '', 'url':'', 'image':'', 'description':''}

    if (index >= 0){
        data['name'] = props.props.data[index].name
        data['url'] = props.props.data[index].url
        data['image'] = props.props.data[index].image
        data['description'] = props.props.data[index].description
    }
    
    return(
        <>
            <AddCreator name={data['name']} url={data['url']} 
            image={data['image']} description={data['description']} {...props}/>
        </>
    )
}