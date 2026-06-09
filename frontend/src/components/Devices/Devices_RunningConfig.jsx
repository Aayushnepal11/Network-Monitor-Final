import { Button, Card, Flex, Typography } from 'antd';
import axios from 'axios';
import React, { useState, useEffect } from 'react';
import MenuBar from '../login/MenuBar';


const Devices_RunningConfig = () => {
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
            const response = await axios.get(`http://127.0.0.1:8000/api/devices/device-run-config/${selectedDevice}/`, {
                headers: headers
            });
            setInterfaceDetails(response.data.interface);
        } catch (error) {
            setInterfaceDetails('Error fetching running configuration details.');
        }
    };



    return (
        <div>
            <Flex justify='space-between'>
                <MenuBar />
                <Card style={{width: '100%'}}>
                    <h1>Running Configuration</h1>

                    <label>Select Device:</label>
                    <select value={selectedDevice} onChange={handleDeviceChange} style={{ width: '350px', height: '5vh', margin: '10px' }}>
                        <option value="">Select a device</option>
                        {devices.map((device) => (
                            <option key={device.id} value={device.id}>
                                {device.device_name}
                            </option>
                        ))}
                    </select>
                    <Button type='primary' onClick={handleFetchInterface}>Get Running Conf...</Button>
                </Card>
            </Flex>
            <Card>
                <h2>Running Configuration Details</h2>
                <pre>{interfaceDetails}</pre>
            </Card>
        </div>
    );
}
export default Devices_RunningConfig;
