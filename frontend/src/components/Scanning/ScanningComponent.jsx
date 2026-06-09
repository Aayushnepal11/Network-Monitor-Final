import React, { useState } from 'react';
import axios from 'axios';
import { Button, Card, Flex } from 'antd';
import MenuBar from '../login/MenuBar';

const ScanComponent = () => {
    const [host, setHost] = useState('');
    const [scanResults, setScanResults] = useState(null);
    const [error, setError] = useState(null);

    const handleScan = async () => {
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/nmap/scan/', {
                host: host,
            });

            console.log(response);
            setScanResults(response.data.scan_results);
            setError(null);
        } catch (error) {
            setScanResults(null);
            setError('Error scanning host. Please try again.');
        }
    };

    return (
        <>
            <Flex justify='space-around'>
                <MenuBar />
                <Card style={{ width: '100%' }}>
                    <div className='container'>
                        <h1>Host Scanner</h1>
                        <div className="col-md-5">
                            <div className='mb-3'>
                                <Flex justify='space-evenly'>
                                    <label htmlFor="host" style={{ margin: '10px' }}>Enter Host:</label>
                                    <input className='form-control'
                                        type="text"
                                        id="host"
                                        style={{ width: '500px', height: '5vh' }}
                                        value={host}
                                        onChange={(e) => setHost(e.target.value)}
                                    />
                                    <div className="mb-3">
                                        <Button type='default' onClick={handleScan}>Scan</Button>
                                    </div>
                                </Flex>
                            </div>
                        </div>
                        {error && <p>{error}</p>}
                        {scanResults && (
                            <div>
                                <h2>Scan Results</h2>
                                <ul>
                                    {scanResults.map((result, index) => (
                                        <li key={index}>
                                            <strong>Host:</strong> {result.host},{' '}
                                            <strong>Hostname:</strong> {result.hostname},{' '}
                                            <strong>State:</strong> {result.state},{' '}
                                            <strong>Open Ports:</strong> {result.open_ports.join(', ')}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </Card>
            </Flex>
        </>

    );
};

export default ScanComponent;
