import { Form, Input, InputNumber, Button } from "antd";
import { useEffect } from "react";

const ProductForm = ({ onSave, initial }: any) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (initial) form.setFieldsValue(initial);
    else form.resetFields();
  }, [initial]);

  const onFinish = (values: any) => {
    onSave(values);
    form.resetFields();
  };

  return (
    <Form form={form} onFinish={onFinish} initialValues={initial || {}} layout="vertical">
      <Form.Item name="name" label="Tên" rules={[{ required: true }]}>
        <Input />
      </Form.Item>
      <Form.Item name="price" label="Giá" rules={[{ required: true }]}>
        <InputNumber min={0} style={{ width: "100%" }} />
      </Form.Item>
      <Button type="primary" htmlType="submit" block>
        Lưu
      </Button>
    </Form>
  );
};

export default ProductForm;
