import React from 'react'
import { Outlet, useNavigate } from 'react-router'
import Header from '../components/Header'
import { Navigate } from 'react-router'
import { useEffect } from 'react';

const user = {};

const AuthLayout = () => {
  const navigate = useNavigate()
  useEffect(() => {
    if (user) {
      
        navigate("/");
      
    }
  }, []);


  return (
    <>
      {
        !user ?(
        <>
        <Header />
      <Outlet />
    </>
        ):
    null
      }
      </>
  );
};

export default AuthLayout;