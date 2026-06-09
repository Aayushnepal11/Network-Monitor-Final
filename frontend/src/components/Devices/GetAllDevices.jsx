import React, { useEffect, useState } from "react";
import { Button, Space, Switch, Table, message } from "antd";
import axios from "axios";
import { CheckCircleOutlined, CloseCircleOutlined } from "@ant-design/icons";


const GetAllDevices = () => {
    const [getDevices, setDevices] = useState([]);
    const token = localStorage.getItem("apiToken");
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

    const handleToggleSwitch = (deviceId, is_active) => {
        const updatedDevices = getDevices.map(device =>
            device.id === deviceId ? { ...device, is_active: !is_active } : device
        );

        setDevices(updatedDevices);

        axios.patch(`http://127.0.0.1:8000/api/devices/update-status/${deviceId}/`, { is_active: !is_active }, { headers });
        if (!is_active == true) {
            message.success("Device Activated")
        } else {
            message.error("Device Deactivated")
        }
    };


    const columns = [
        {
            title: "ID",
            dataIndex: "id",
            key: "id",
        },
        {
            title: "Device Name",
            dataIndex: "device_name",
            key: "device_name",

        },
        {
            title: "Hostname",
            dataIndex: "hostname",
            key: "hostname",
        },
        {
            title: "Actions",
            key: "actions",
            render: (text, record) => (
                <Space>
                    {record.is_active ? (
                        <CheckCircleOutlined style={{ color: 'green' }} />
                    ) : (
                        <CloseCircleOutlined style={{ color: 'red' }} />
                    )}
                    <Switch
                        checked={record.is_active}
                        onChange={() => handleToggleSwitch(record.id, record.is_active)}
                    />
                </Space>
            ),
        },
    ];

    return (
        <>
            <h1>Device List</h1>
            <Table dataSource={getDevices} columns={columns} />
        </>
    );
};

export default GetAllDevices;
