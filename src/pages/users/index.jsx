import React, { useState } from "react";

const Users = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [data, setData] = useState([]);
  const [editingItem, setEditingItem] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Number(age) < 0) {
      return alert("Wrong age");
    }

    if (editingItem) {
      setData(
        data.map((user) =>
          user.id === editingItem.id
            ? { ...user, name, age: Number(age) }
            : user
        )
      );
      setEditingItem(null);
    } else {
      const user = {
        id: Date.now(),
        name,
        age: Number(age),
      };
      setData((prev) => [...prev, user]);
    }

    setName("");
    setAge("");
  };

  const handleUpdate = (user) => {
    setName(user.name);
    setAge(user.age);
    setEditingItem(user);
  };

  const handleCancel = () => {
    setEditingItem(null);
    setName("");
    setAge("");
  };

  const handleDelete = (id) => {
    setData(data.filter((user) => user.id !== id));
  };

  return (
    <div className="max-w-2xl mx-auto p-6 min-h-screen">
      <h2 className="text-2xl font-bold mb-4 text-center">Users</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-4 flex flex-col gap-3"
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="Enter name"
          className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          required
        />
        <input
          value={age}
          onChange={(e) => setAge(e.target.value)}
          type="number"
          placeholder="Enter age"
          className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          required
        />

        <div className="flex gap-2">
          <button
            type="submit"
            className={`px-4 py-2 rounded-lg text-white font-medium ${
              editingItem
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-blue-500 hover:bg-blue-600"
            }`}
          >
            {editingItem ? "Update" : "Submit"}
          </button>

          {editingItem && (
            <button
              onClick={handleCancel}
              type="button"
              className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="mt-6 space-y-4">
        {data?.map((user) => (
          <div
            key={user.id}
            className="bg-gray-50 border rounded-lg p-4 flex items-center justify-between shadow-sm"
          >
            <div>
              <h3 className="text-lg font-semibold">{user.name}</h3>
              <p className="text-gray-600">{user.age} years old</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleUpdate(user)}
                className="px-3 py-1 rounded-lg bg-yellow-400 hover:bg-yellow-500 text-white text-sm"
              >
                Update
              </button>
              <button
                onClick={() => handleDelete(user.id)}
                className="px-3 py-1 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;
