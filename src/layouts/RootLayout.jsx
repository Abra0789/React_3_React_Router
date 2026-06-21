import React from 'react'
import { Outlet, useNavigate } from 'react-router'
import Header from '../components/Header'
import { Navigate } from 'react-router'
import { useEffect } from 'react';

const user = {};

const RootLayout = () => {
  const navigate = useNavigate()
  useEffect(() => {
    if (!user) {
      
        navigate("/login");
      
    }
  }, []);


  return (
    <>
      {
        user ?(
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

export default RootLayout;