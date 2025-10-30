import { useEffect, useState } from "react";
import { Table, Button, Space, Modal, message } from "antd";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../api/productApi";
import ProductForm from "../components/ProductForm";
import { useNavigate } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  price: number;
}

const ProductPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const navigate = useNavigate();

  const loadData = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch {
      message.error("Token hết hạn, vui lòng đăng nhập lại!");
      localStorage.removeItem("token");
      navigate("/login");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id: number) => {
    await deleteProduct(id);
    message.success("Xoá thành công!");
    loadData();
  };

  const handleSave = async (product: any) => {
    if (editing) {
      await updateProduct(editing.id, product);
      message.success("Cập nhật thành công!");
    } else {
      await createProduct(product);
      message.success("Thêm mới thành công!");
    }
    setVisible(false);
    setEditing(null);
    loadData();
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">Quản lý sản phẩm</h1>
        <Button onClick={logout} danger>Đăng xuất</Button>
      </div>

      <Button type="primary" onClick={() => setVisible(true)}>Thêm sản phẩm</Button>

      <Table
        dataSource={products}
        rowKey="id"
        columns={[
          { title: "ID", dataIndex: "id" },
          { title: "Tên sản phẩm", dataIndex: "name" },
          { title: "Giá", dataIndex: "price" },
          {
            title: "Hành động",
            render: (_, record) => (
              <Space>
                <Button onClick={() => { setEditing(record); setVisible(true); }}>Sửa</Button>
                <Button danger onClick={() => handleDelete(record.id)}>Xoá</Button>
              </Space>
            ),
          },
        ]}
      />

      <Modal
        open={visible}
        onCancel={() => { setVisible(false); setEditing(null); }}
        footer={null}
        title={editing ? "Cập nhật sản phẩm" : "Thêm sản phẩm"}
      >
        <ProductForm onSave={handleSave} initial={editing} />
      </Modal>
    </div>
  );
};

export default ProductPage;
