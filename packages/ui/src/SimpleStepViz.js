import React from "react";
import { Classes, Icon } from "@blueprintjs/core";
import classNames from "classnames";

export default ({ steps, ...rest }) => (
  <div style={{ display: "flex", justifyContent: "center" }}>
    <ul className={Classes.BREADCRUMBS} {...rest}>
      {steps.map(({ completed, active, text }, i) => (
        <li key={i}>
          <div
            className={classNames(Classes.BREADCRUMB, {
              [Classes.BREADCRUMB_CURRENT]: active
            })}
          >
            <Icon icon={completed ? "tick-circle" : undefined} />
            {text}
          </div>
        </li>
      ))}
    </ul>
  </div>
);
