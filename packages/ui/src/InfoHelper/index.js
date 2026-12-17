import React from "react";
import { Classes, Popover, Button, Tooltip, Icon } from "@blueprintjs/core";
import classnames from "classnames";
import "./style.css";
import { popoverOverflowModifiers } from "..";

export default ({
  className,
  content,
  children,
  icon = "info-sign",
  isPopover,
  isButton,
  size,
  isInline,
  clickable,
  color,
  noMarginTop,
  popoverProps = {},
  disabled,
  displayToSide,
  style,
  ...rest
}) => {
  const IconToUse = isButton ? Button : Icon;
  const iconProps = {
    icon,
    color,
    disabled
  };
  if (!isButton) iconProps.size = size;

  const IconInner = <IconToUse {...iconProps} {...rest} />;
  let toReturn;
  const toolTipOrPopoverProps = {
    disabled:
      disabled ||
      (!isPopover && window.Cypress && !window.Cypress.allowInfoHelperTooltips),
    popoverClassName: `tg-info-helper-popover ${Classes.TOOLTIP}`,
    content: content || children,
    modifiers: popoverOverflowModifiers,
    ...popoverProps
  };
  if (displayToSide) {
    toReturn = (
      <React.Fragment>
        {IconInner}
        <span style={{ paddingLeft: 5, fontStyle: "italic" }}>
          {content || children}
        </span>
      </React.Fragment>
    );
  } else if (isPopover) {
    toReturn = <Popover {...toolTipOrPopoverProps}>{IconInner}</Popover>;
  } else {
    toReturn = (
      <Tooltip position="top" {...toolTipOrPopoverProps}>
        {IconInner}
      </Tooltip>
    );
  }
  const El = isInline ? "span" : "div";
  return (
    <El
      style={{
        ...(clickable ? { cursor: "pointer" } : {}),
        ...(isInline ? {} : { display: "flex" }),
        ...style
      }}
      className={classnames(
        "info-helper-wrapper",
        {
          "info-helper-wrapper-noMarginTop": noMarginTop,
          "info-helper-clickable": isPopover
        },
        className
      )}
    >
      {toReturn}
    </El>
  );
};
