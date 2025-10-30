import React, { Component, type ChangeEvent } from "react";
import { UserContext } from "../../context/UserContext";

class Filter extends Component {
  static contextType = UserContext;
  declare context: React.ContextType<typeof UserContext>;

  state = {
    search: "",
  };

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    this.setState({ search: value });

    if (value.length >= 3 || value.length === 0) {
      this.context.filterUsers(value);
    }
  };

  render() {
    return (
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={this.state.search}
          placeholder="Filter users..."
          onChange={this.handleChange}
          style={{
            padding: "10px",
            width: "30%",
            borderRadius: "6px",
            border: "1px solid #ccc",
            fontSize: "14px",
          }}
        />
      </div>
    );
  }
}

export default Filter;
