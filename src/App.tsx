import { Outlet } from 'react-router-dom'
import './App.css'
import Navegador from './components/Navegador'
import Rodape from './components/Rodape'
import Cabecalho from './components/Cabecalho'

export default function App(){
  return(
    <>
    <Navegador/>

    <Cabecalho/>

    <Outlet/>

    <Rodape/>
    </>
  )
}
