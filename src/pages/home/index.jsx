import React, { Component } from "react";

export default class Home extends Component {
  constructor() {
    super();
    this.state = {
      title: "",
      price: "",
      discount: "",
      data: [],
      editingItem: null,
    };
  }

  handleSubmit = (e) => {
    e.preventDefault();
    const { price, data, title, editingItem, discount } = this.state;
    if (Number(price) < 0) {
      return alert("Error Price");
    }

    if (Number(discount) < 0 || Number(discount) > 100) {
      return alert("Wrong Discount");
    }

    if (editingItem) {
      const editedData = data.map((product) =>
        product.id === editingItem.id
          ? {
              id: editingItem.id,
              title,
              price: Number(price),
              discount: Number(discount),
            }
          : product
      );
      this.setState({
        data: editedData,
        title: "",
        price: "",
        discount: "",
        editingItem: null,
      });
    } else {
      const product = {
        id: Date.now(),
        title,
        price: Number(price),
        discount: Number(discount),
      };
      this.setState({
        data: [...data, product],
        title: "",
        price: "",
        discount: "",
      });
    }
  };

  handleCancel = () => {
    this.setState({ editingItem: null, title: "", price: "", discount: "" });
  };

  handleDelete = (id) => {
    this.setState({
      data: this.state.data.filter((product) => product.id !== id),
    });
  };

  handleUpdate = (product) => {
    this.setState({
      title: product.title,
      price: product.price,
      discount: product.discount,
      editingItem: product,
    });
  };

  render() {
    const { price, title, data, editingItem, discount } = this.state;
    return (
      <div className="max-w-3xl mx-auto p-6 min-h-screen">
        <h2 className="text-2xl font-bold mb-4 text-center">Products</h2>

        <form
          onSubmit={this.handleSubmit}
          className="bg-white shadow-md rounded-lg p-6 mb-8 space-y-4"
        >
          <input
            value={title}
            onChange={(e) => this.setState({ title: e.target.value })}
            type="text"
            placeholder="Product Title"
            className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-blue-300"
          />
          <input
            value={price}
            onChange={(e) => this.setState({ price: e.target.value })}
            type="number"
            placeholder="Price"
            className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-blue-300"
          />
          <input
            value={discount}
            onChange={(e) => this.setState({ discount: e.target.value })}
            type="number"
            placeholder="Discount %"
            className="w-full border rounded-lg px-3 py-2 focus:ring focus:ring-blue-300"
          />

          <div className="flex gap-3">
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              {editingItem ? "Update" : "Submit"}
            </button>
            {editingItem && (
              <button
                onClick={this.handleCancel}
                type="button"
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="grid gap-6">
          {data?.map((product) => (
            <div
              key={product.id}
              className="bg-white shadow-md rounded-lg p-4 border"
            >
              <h3 className="text-lg font-semibold mb-2">{product.title}</h3>

              {product.discount ? (
                <div className="space-x-2">
                  <span className="line-through text-gray-500">
                    ${product.price}
                  </span>
                  {product.discount === 100 ? (
                    <span className="text-green-600 font-bold">FREE</span>
                  ) : (
                    <span className="text-green-600 font-bold">
                      $
                      {product.price - (product.price * product.discount) / 100}
                    </span>
                  )}
                  <span className="text-sm text-red-500">
                    (-{product.discount}%)
                  </span>
                </div>
              ) : (
                <p className="text-gray-700">
                  Price: ${product.price ? product.price : "FREE"}
                </p>
              )}

              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => this.handleDelete(product.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                >
                  Delete
                </button>
                <button
                  onClick={() => this.handleUpdate(product)}
                  className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
                >
                  Update
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
}
