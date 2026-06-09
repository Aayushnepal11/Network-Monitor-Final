import React from 'react';
import {
    AppstoreOutlined, DashboardOutlined, LogoutOutlined,
    SnippetsOutlined, SettingOutlined, UserOutlined, ApartmentOutlined, AimOutlined,
    DeploymentUnitOutlined, ClusterOutlined, EyeOutlined
} from '@ant-design/icons';
import { Menu } from 'antd';
import { useLocation, useNavigate } from 'react-router-dom';
function getItem(label, key, icon, children, type) {
    return {
        key,
        icon,
        children,
        label,
        type,
    };
}


const MenuBar = () => {
    const navigate = useNavigate('');
    const location = useLocation();

    const items = [
        getItem('Dashboard', '/dashboard', <DashboardOutlined />),
        getItem('Devices', 'sub2', <AppstoreOutlined />, [
            getItem('Versions', '/devices/versions', <ClusterOutlined />),
            getItem('Interface', '/devices/interfaces', <ApartmentOutlined />),
            getItem('Configuration', '/devices/running-config', <DeploymentUnitOutlined />),
        ]),
        {
            type: 'divider',
        },
        getItem('Networking', 'sub4', <SettingOutlined />, [
            getItem('Scanning', '/scanning', <AimOutlined />),
            getItem('Analyzing', '/packet-capture', <SnippetsOutlined />,),
            getItem('Monitoring', '/network/monitoring', <EyeOutlined />),
        ]),
        getItem('Profile', '/profile', <UserOutlined />),
        getItem('Logout', '/logout', <LogoutOutlined />,),
        ,
    ];
    const handleMenuClick = (item) => {
        navigate(item.key);
    };
    return (
        <Menu
            style={{
                width: 256,
            }}
            defaultSelectedKeys={location.pathname}
            defaultOpenKeys={['sub2']}
            mode="inline"
            items={items}
            onClick={handleMenuClick}
        />
    );
};
export default MenuBar;