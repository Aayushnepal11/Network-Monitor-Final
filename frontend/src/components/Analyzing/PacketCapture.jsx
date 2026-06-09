// http://127.0.0.1:8000/api/capture/capture-packets/
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, Flex, message } from 'antd';
import MenuBar from '../login/MenuBar';

const PacketCapture = () => {
  const [packets, setPackets] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/capture/capture-packets/');
        setPackets(response.data.packets);
      } catch (error) {
        message.error('Something went wrong')
        setError(error.message);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <Flex justify='sapce-between'>
        <MenuBar />
        <Card style={{width: '100%'}}>
          <h1>Packet Capture Results</h1>
          {error && <p>Error: {error}</p>}
          <pre>
            {packets.map((packet, index) => (
              <div key={index}>{packet}</div>
            ))}
          </pre>
        </Card>
      </Flex>
    </>

  );
};

export default PacketCapture;
