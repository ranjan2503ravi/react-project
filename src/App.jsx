import React from "react";
import IframeView from "./components/IframeView";
import JsonView from "./components/JsonView";

const App = () => {
  return (
    <div className="flex h-screen">

      <IframeView />
      <JsonView />

    </div>
  );
};

export default App;