import { Form, Input, Button, message } from "antd"
import axios from "axios"

const ResetPasswordComponent =  () => {
    const onFinish = async(values) => {
        const response = await axios.post('http://127.0.0.1:8000/api/users/send-reset-password-email/', values)
        message.success(response.data.message)
    }
    return (
        <>
            <h1>Resset Your Password</h1>
            <Form
                onFinish={onFinish}
            >
              <Form.Item
                label="Email"
                name="email"
                rules={[
                  {
                    required: true,
                    message: 'Please enter your email.'
                  }
                ]}
              >
                <Input/>
              </Form.Item>
              <Form.Item>
                <Button htmlType='submit'>Send</Button>
              </Form.Item>
            </Form>
        </>
    )
}

export default ResetPasswordComponent;