import { Form, message, Input, Button } from "antd";
import axios from "axios";

const ChangePasswordComponent = () => {
    const [form] = Form.useForm();
    const userToken = localStorage.getItem('apiToken')
    const onFinish = (values) => {
        const headers = {
            'Authorization': `Bearer ${userToken}`,
            'Content-Type': 'application/json',
        };
    
        axios.post('http://127.0.0.1:8000/api/users/changepassword/', {
            password: values.password,
            password2: values.password2
        }, {
            headers: headers,
        }).then((res) => {
            message.success(res.data.message);
        }).catch((error) => {
            console.log(error);
            message.error('Failed to change the password');
        });
    };
    
    const formItemLayout = {
        labelCol: {
          xs: {
            span: 24,
          },
          sm: {
            span: 8,
          },
        },
        wrapperCol: {
          xs: {
            span: 24,
          },
          sm: {
            span: 16,
          },
        },
      };
    return (
        <>
            <Form
                {...formItemLayout}
                form={form}
                name="register"
                onFinish={onFinish}

                style={{
                    maxWidth: 600,
                }}
                scrollToFirstError
            >
                <Form.Item
                    name="password"
                    label="Password"
                    rules={[
                        {
                            required: true,
                            message: 'Please input your password!',
                        },
                    ]}
                    hasFeedback
                >
                    <Input.Password />
                </Form.Item>

                <Form.Item
                    name="password2"
                    label="Confirm Password"
                    dependencies={['password']}
                    hasFeedback
                    rules={[
                        {
                            required: true,
                            message: 'Please confirm your password!',
                        },
                        ({ getFieldValue }) => ({
                            validator(_, value) {
                                if (!value || getFieldValue('password') === value) {
                                    return Promise.resolve();
                                }
                                return Promise.reject(new Error('The new password that you entered do not match!'));
                            },
                        }),
                    ]}
                >
                    <Input.Password />
                </Form.Item>
                <Form.Item>
                    <Button type='primary' htmlType="submit">Change Password</Button>
                </Form.Item>
            </Form>
        </>
    )
}


export default ChangePasswordComponent;