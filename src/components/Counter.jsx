//rcc
import React, { Component } from "react";

export default class Counter extends Component {
  constructor() {
    super();
    this.state = {
      count: 0,
      data: null,
      error: null,
      loading: true,
      show: true,
    };
  }

  dec = () => {
    if (this.state.count !== 0) {
      this.setState({ count: this.state.count - 1 });
    }
  };
  res = () => {
    this.setState({ count: 0 });
  };

  render() {
    const { show } = this.state;
    return (
      <div>
        <h2>Counter {this.state.count}</h2>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          increment
        </button>
        <button onClick={this.dec}>decrement</button>
        <button onClick={this.res}>reset</button>

        {show && (
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Et velit
            dolor excepturi eligendi? Hic repellendus, officiis eius eaque
            dignissimos saepe ab eum. Dignissimos, cupiditate reiciendis
            consequatur nihil nisi doloribus obcaecati!
          </p>
        )}
        <button onClick={() => this.setState({ show: !show })}>Hide</button>
      </div>
    );
  }
}
