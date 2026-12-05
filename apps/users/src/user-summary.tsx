import singleSpaReact from "single-spa-react";
import React from "react";
import ReactDOMClient from "react-dom/client";

// eslint-disable-next-line
const UserSummary = ({userName}: {userName: string}) => {
  return (
    <div>
      <h2>User Summary</h2>
      <p>
        This is a summary of the user information for <strong>{userName}</strong>
      </p>
    </div>
  );
};

const lifecyle = singleSpaReact({
  React,
  ReactDOMClient,
  rootComponent: UserSummary,
  renderType: "createRoot",
  errorBoundary(error) {
    console.error("User summary failed:", error);
    return <p>Unable to display user summary.</p>;
  },
});

export const {bootstrap, mount, unmount} = lifecyle;
