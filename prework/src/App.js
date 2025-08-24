import logo from './logo.svg'
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import AddCreator from './pages/AddCreator.jsx'
import EditCreator from './pages/editCreator.jsx'
import ShowCreators from './pages/showCreators.jsx'
import ViewCreator from './pages/viewCreator.jsx'
import { useState } from 'react'

function App() {

	const [props, setProps] = useState({
		'remove': false,
		'isView': false,
		'selectedIndex': -1,
		'data':[]
	})
	/*
	data => {
	}
	*/

	const data = {
		'props': props,
		'propsSetter': setProps
	}

	return (
		<BrowserRouter>
			<Routes>
			<Route path="/" element={<ShowCreators {...data} />} />
			<Route path="/add" element={<AddCreator {...data} name='' url='' image='' description={''}/>} />
			<Route path="/edit/:id" element={<EditCreator {...data} />} />
			<Route path="/view/:id" element={<ViewCreator {...data}/>} />
			</Routes>
		</BrowserRouter>
	)
}

export default App
