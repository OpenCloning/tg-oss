import React from "react";
import { Classes } from "@blueprintjs/core";
import { DialogFooter, InputField, wrapDialog } from "@opencloning/tg-oss-ui";
import { compose } from "recompose";
import { reduxForm } from "redux-form";

export const EditTrackNameDialog = compose(
  wrapDialog({
    title: "Edit Track Name"
  }),
  reduxForm({ form: "EditTrackNameDialog" })
)(function ({ handleSubmit, updateName, hideModal }) {
  return (
    <div>
      <div className={Classes.DIALOG_BODY}>
        <InputField
          autoFocus
          label="New Name"
          isRequired
          name="name"
        ></InputField>
      </div>
      <DialogFooter
        onClick={handleSubmit(async ({ name }) => {
          await updateName({ newName: name });
          hideModal();
        })}
      ></DialogFooter>
    </div>
  );
});
