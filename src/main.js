import './style.css'
import { homepage } from './pages/home.js'
import { profilepage } from './pages/profile.js'
import { cart } from './pages/cart.js'
import { admin } from './pages/admin.js'

function render(){
  const path = window.location.pathname
  console.log(path)
  if(path== '/'){
   homepage()
  }else if (path == '/profile') {
    profilepage();
  }else if(path == '/admin'){
    admin()
  }else if(path == '/cart'){
    cart()
  }else{
    document.querySelector('#app').innerHTML='<h1>ไม่พบหน้า</h1>'  
  }
}

render()