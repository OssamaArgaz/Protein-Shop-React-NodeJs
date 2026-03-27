import './App.css'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.min.js'
import '../src/plugins/icofont/icofont.min.css'
import Header from './components/HeaderComponent/Header'
import Home from './pages/home/Home.jsx'


function App() {

  return (
    <>
      <Header></Header>
      
      <Home></Home>
    </>
  )
}

export default App
