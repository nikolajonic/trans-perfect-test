import React from "react";
import { UserContext, UserProvider } from "./context/UserContext";
import Table from "./components/Table";
import Filter from "./components/Filter";

class App extends React.Component {
  static contextType = UserContext;
  declare context: React.ContextType<typeof UserContext>;
  render() {
    return (
      <div
        style={{
          fontFamily: "Inter, Arial, sans-serif",
          borderRadius: "8px",
          padding: "20px",
        }}
      >
        <h2
          style={{
            fontSize: "20px",
            fontWeight: 600,
            marginBottom: "100px",
          }}
        >
          TransPerfect Test
        </h2>
        <UserProvider>
          <Filter />
          {this.context.loading ? <div>Loading...</div> : <Table />}
        </UserProvider>
      </div>
    );
  }
}

export default App;
