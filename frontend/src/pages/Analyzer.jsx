import { Button, Form, Flex, message, Input, Layout,Modal } from "antd";
import axios from "axios";
import { useState } from "react";

const Analyzer = () => {
    const [form] = Form.useForm();
    const [whoisData, setWhoisData] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(null);
    const handleOk = () => {
        setIsModalOpen(false)
    }
    const handleCancel = () => {
        setIsModalOpen(false)
    }
    const onFinish = async () => {
        try {
            const response = await axios.post("http://127.0.0.1:8000/api/whois/", {
                url: form.getFieldValue("url")
            });

            setWhoisData(response.data);
            message.success('WHOIS information fetched');
            setIsModalOpen(true);
            
           
        } catch (error) {
            console.error(error);
            message.error('Failed to fetch WHOIS information');
        }
    };

    return (
        <>
            <Flex align="center" justify="space around" style={{ margin: '5px' }}>
                <div className="banner">
                    <div className="information-content">
                        <h1 className="title">Uncover the Digital Identity:</h1>
                        <h2 className="text">WHOIS Search, Where Every Domain Tells Its Story!</h2>
                        <p className="dbrief">
                            "Explore the digital landscape with WHOIS Search, a powerful tool that unravels the mysteries behind every .com and .org domain. Delve into the details, unravel the story,
                            and unveil the identity—because every domain has a tale to tell, waiting for you to discover."
                        </p>
                    </div>
                </div>
                <Form onFinish={onFinish}  form={form} className="url-form">
                    <Form.Item
                        name="url"
                        label="URL"
                        rules={[
                            {
                                required: true,
                            },
                            {
                                type: 'url',
                                warningOnly: true,
                            },
                            {
                                type: 'string',
                                min: 6,
                            },
                        ]}
                    >
                        <Input placeholder="Url" />
                    </Form.Item>
                    <Form.Item className="btn-url">
                        <Button type='primary' htmlType='submit'>Fetch Data</Button>
                    </Form.Item>
                </Form>
            </Flex>
            <Modal open={isModalOpen} onOk={handleOk} onCancel={handleCancel}>
            {whoisData && (
                    <>
                    
                        <h3 className="title-main">WHOIS Information:</h3>
                        <pre>Domain Name: {whoisData.domain_name}</pre>
                        <pre>Registrar: {whoisData.registrar}</pre>
                        <pre>Updated Date: {whoisData.updated_date}</pre>
                        <pre>Creation Date: {whoisData.creation_date}</pre>
                        <pre>Expiration Date: {whoisData.expiration_date}</pre>
                        <pre className="title-modal">Name Servers: </pre>
                        <pre>
                            <ul>
                                {whoisData.name_servers.map((server, index)=> (
                                    <li key={index}>{server}</li>
                                ))}
                            </ul>
                        </pre>
                        <pre className="title-modal">Status: </pre>
                        <pre>
                            <ul style={{display:'flex', flexDirection:'column', margin:'0'}}>
                                {whoisData.status.map((status, index)=> (
                                        <li style={{fontSize: '9px', fontWeight: 'bolder'}} key={index}>{status}</li>
                                ))}
                            </ul>
                        </pre>
                        <pre className="title-modal">Emails: </pre>
                        <pre>
                            <ul>
                                {whoisData.emails.map((email, index)=> (
                                        <li key={index}>{email}</li>
                                ))}

                            </ul>
                        </pre>
                        <pre>DNSsec: {whoisData.dnssec}</pre>
                        <pre>Name: {whoisData.name}</pre>
                        <pre>org: {whoisData.org}</pre>
                        <pre>Address: {whoisData.address}</pre>
                        <pre>City: {whoisData.city}</pre>
                        <pre>State: {whoisData.state}</pre>
                        <pre>Registrant Postal Code: {whoisData.registrant_postal_code}</pre>
                        <pre>Country: {whoisData.country}</pre>

                    </>
                )}
            </Modal>
        </>
    );
};

export default Analyzer;
