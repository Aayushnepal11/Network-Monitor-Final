import { Button, Card, Flex, Typography } from 'antd';
import axios from 'axios';
import React, { useState, useEffect } from 'react';
import MenuBar from '../login/MenuBar';


const Devices_Interfaces = () => {
    const [devices, setDevices] = useState([]);
    const [selectedDevice, setSelectedDevice] = useState('');
    const [interfaceDetails, setInterfaceDetails] = useState('');
    const token = localStorage.getItem('apiToken')
    const { Title } = Typography;

    const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(
                    "http://127.0.0.1:8000/api/devices/all-routers/",
                    {
                        headers: headers,
                    }
                );
                setDevices(response.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };


        fetchData();
    }, []);

    const handleDeviceChange = (event) => {
        setSelectedDevice(event.target.value);
    };

    const handleFetchInterface = async () => {
        try {
            const response = await axios.get(`http://127.0.0.1:8000/api/devices/device-config/${selectedDevice}/`, {
                headers: headers
            });
            setInterfaceDetails(response.data.interface);
        } catch (error) {
            setInterfaceDetails('Error fetching interface details.');
        }
    };



    return (
        <div>
            <Flex justify='space-between'>
            <MenuBar />
            <Card style={{width: '100%'}}>

                <h1>Interface Details</h1>

                <label>Select Device:</label>
                <select value={selectedDevice} onChange={handleDeviceChange} style={{ width: '350px', height: '5vh', margin: '10px' }}>
                    <option value="">Select a device</option>
                    {devices.map((device) => (
                        <option key={device.id} value={device.id}>
                            {device.device_name}
                        </option>
                    ))}
                </select>
                <Button type='primary' onClick={handleFetchInterface}>Fetch Interface Details</Button>
            </Card>
            </Flex>
            <Card>
                <h2>Interface Details</h2>
                <pre>{interfaceDetails}</pre>
            </Card>
        </div>
    );
}
export default Devices_Interfaces;
