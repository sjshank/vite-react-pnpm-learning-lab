import {TextField} from "@radix-ui/themes";
import {Controller, useFormContext} from "react-hook-form";
import type {ProfileValues} from "./types";

export const EmailControlledFormField = () => {
  // It uses the useFormContext hook to access the form context provided by FormProvider in the parent component.
  const {control} = useFormContext<ProfileValues>();
  return (
    <>
      <div>
        <Controller
          name="email"
          control={control}
          render={({field, fieldState}) => (
            <>
              <TextField.Root type="email" radius="large" placeholder="Email" aria-invalid={fieldState.invalid} aria-describedby={fieldState.error ? "email-error" : undefined} value={field.value} onChange={field.onChange} ref={field.ref} onBlur={field.onBlur} required />
              {fieldState.error && (
                <p id="email-error" role="alert">
                  {fieldState.error.message}
                </p>
              )}
            </>
          )}
        />
      </div>
    </>
  );
};
