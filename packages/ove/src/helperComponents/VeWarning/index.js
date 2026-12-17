import React from "react";
import { Classes, Icon, Tooltip } from "@blueprintjs/core";
import "./style.css";

function VeWarning(props) {
  const { message, tooltip, ...rest } = props;
  return (
    <div className="veWarningMessage" {...rest}>
      <Tooltip
        position="bottom"
        intent="warning"
        popoverClassName={Classes.POPOVER_CONTENT_SIZING}
        content={tooltip}
      >
        <Icon size={20} intent="warning" icon="warning-sign" />
      </Tooltip>
      {message}
    </div>
  );
}

export default VeWarning;
