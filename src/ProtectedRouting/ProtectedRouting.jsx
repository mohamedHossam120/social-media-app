import React from 'react'
import Login from '../Pages/Login/Login';
import { Navigate } from 'react-router-dom';

export default function ProtectedRouting(props) {
  console.log(props.children);
  if(localStorage.getItem("token")){
    return props.children
  }
  else{
    return <Navigate to='/login'/>
  }
}
