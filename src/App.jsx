import { useEffect, useState } from "react";
import "./App.css";
import { Button, Modal, Input } from "antd";
import axios from "axios";
import { Checkbox } from "antd";
let url = "http://localhost:3000/users";
function App() {
  let [users, setUsers] = useState([]);
  let [check, setCheck] = useState([]);
  let [id, idx] = useState("");
  let [edit, setEdit] = useState({
    name: "",
    email: "",
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpenE, setIsModalOpenE] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleOkE = () => {
    setIsModalOpenE(false);
  };

  const handleCancelE = () => {
    setIsModalOpenE(false);
  };

  async function get() {
    try {
      let { data } = await axios.get(url);
      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    get();
  }, []);
  async function delet(id) {
    try {
      await axios.delete(`${url}/${id}`);
      get();
    } catch (error) {
      console.error(error);
    }
  }
  async function add(eve) {
    eve.preventDefault();
    let userNew = {
      name: eve.target["name"].value,
      email: eve.target["email"].value,
    };
    try {
      await axios.post(url, userNew);
      get();
      setIsModalOpen(false);
      eve.target.reset;
    } catch (error) {
      console.error(error);
    }
  }
  function ed(user) {
    idx(user.id);
    setEdit({ name: user.name, email: user.email });
    setIsModalOpenE(true);
  }
  async function edits(eve) {
    eve.preventDefault();
    try {
      await axios.put(`${url}/${id}`, edit);
      get();
      setIsModalOpenE(false);
      eve.target.reset;
    } catch (error) {
      console.error(error);
    }
  }
  function che(id) {
    if (!check.includes(id)) {
      setCheck([...check, id]);
    } else {
      setCheck(check.filter((el) => el !== id));
    }
  }
  async function deleteSelected() {
    try {
      await Promise.all(
        check.map((userId) => axios.delete(`${url}/${userId}`)),
      );
      setCheck([]);
      get();
    } catch (error) {
      console.error("Ошибка при массовом удалении:", error);
    }
  }
  return (
    <section className="max-w-[1200px] m-auto pt-[30px]">
      <div className="flex justify-between items-center">
        <Button type="primary" onClick={showModal}>
          Open Modal
        </Button>
        {check.length > 0 && (
          <Button
            danger
            type="primary"
            onClick={deleteSelected}
            className="mb-4"
          >
            Delete Selected ({check.length})
          </Button>
        )}
      </div>
      <div className="pt-[30px]">
        <div className="overflow-hidden rounded-lg border border-gray-200 shadow-md">
          <table className="min-w-full divide-y divide-gray-200 bg-white text-left text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 font-bold text-gray-900">
                  {" "}
                    <Checkbox
                      checked={
                        check.length === users.length && users.length > 0
                      }
                      indeterminate={
                        check.length > 0 && check.length < users.length
                      }
                      onChange={(e) => {
                        if (e.target.checked) {
                          setCheck(users.map((u) => u.id));
                        } else {
                          setCheck([]);
                        }
                      }}
                    />
                </th>
                <th className="px-6 py-4 font-bold text-gray-900">ID</th>
                <th className="px-6 py-4 font-bold text-gray-900">Имя</th>
                <th className="px-6 py-4 font-bold text-gray-900">Email</th>
                <th className="px-6 py-4 font-bold text-gray-900 pl-[50px]">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {users.map((user, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-gray-500">
                    {" "}
                    <Checkbox
                      checked={check.includes(user.id)}
                      onChange={() => che(user.id)}
                    />
                  </td>
                  <td className="px-6 py-4 text-gray-500">#{i + 1}</td>
                  <td className="px-6 py-4 font-medium text-[16px] text-gray-900">
                    {user.name}
                  </td>
                  <td className="px-6 py-4 text-gray-600">{user.email}</td>
                  <td className="flex gap-[10px] px-6 py-4  ">
                    <Button
                      variant="solid"
                      color="red"
                      onClick={() => delet(user.id)}
                    >
                      Delet
                    </Button>
                    <Button
                      variant="solid"
                      color="primary"
                      onClick={() => ed(user)}
                    >
                      Edit
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Modal
        title="Basic Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={null}
      >
        <form
          className="flex flex-col gap-[10px] justify-start items-start"
          onSubmit={(e) => add(e)}
        >
          <Input type="text" placeholder="name" name="name" />
          <Input type="text" placeholder="email" name="email" />
          <Button htmlType="submit" variant="filled" color="blue">
            save
          </Button>
        </form>
      </Modal>
      <Modal
        title="Basic Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpenE}
        onOk={handleOkE}
        onCancel={handleCancelE}
        footer={null}
      >
        <form
          className="flex flex-col gap-[10px] justify-start items-start"
          onSubmit={edits}
        >
          <Input
            value={edit.name}
            type="text"
            placeholder="name"
            onChange={(e) => setEdit({ ...edit, name: e.target.value })}
            name="nameE"
          />
          <Input
            value={edit.email}
            type="text"
            onChange={(e) => setEdit({ ...edit, email: e.target.value })}
            placeholder="email"
            name="emailE"
          />
          <Button htmlType="submit" variant="filled" color="blue">
            save
          </Button>
        </form>
      </Modal>
    </section>
  );
}

export default App;
