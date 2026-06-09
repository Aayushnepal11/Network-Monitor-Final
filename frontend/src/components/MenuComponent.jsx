import React, { useState } from 'react';
import {
    HomeOutlined, CloudServerOutlined, 
    SecurityScanOutlined, RadarChartOutlined,
    LoginOutlined
} 
from '@ant-design/icons';

import { Menu } from 'antd';
import {useNavigate} from "react-router-dom";


const MenuComponent = (props) => {
  const items = [
    {
      label: 'Home',
      key: '/',
      icon: <HomeOutlined/>,
    },
    {
      label: 'Services',
      key: '/service',
      icon: <CloudServerOutlined />,
    },
    {
      label: 'Scanner',
      key: '/scanner',
      icon: <SecurityScanOutlined />,
    },
    {
      label: 'Analyzer',
      key: '/analyzer',
      icon: <RadarChartOutlined />,
    },
    {
      label: 'Login',
      key: '/login',
      icon: <LoginOutlined />,
    },
  ];
  const navigate = useNavigate()
  const [current, setCurrent] = useState('/');
  return (
  <>
    <Menu className='navbar' onClick={({key})=>{
      navigate(key)
      setCurrent(props.current)
    }} selectedKeys={[current]} mode="horizontal" items={items}>
      
    </Menu>
  </>
  )
};


export default MenuComponent;
