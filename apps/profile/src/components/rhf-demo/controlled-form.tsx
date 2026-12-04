import {Box, Container, Button, Flex, TextField, Heading, Spinner} from "@radix-ui/themes";
import {Controller, FormProvider, useForm} from "react-hook-form";
import type {ProfileValues} from "./types";
import {ProfileSchema} from "./schema";
import {zodResolver} from "@hookform/resolvers/zod";
import {EmailControlledFormField} from "./email-controlled-form-field";

export const ControlledForm = () => {
  const defaultValues: ProfileValues = {
    name: "",
    email: "",
    age: 0,
  };
  const methods = useForm<ProfileValues>({
    resolver: zodResolver(ProfileSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    reset,
    control,
    formState: {isSubmitting},
  } = methods;

  const onSubmit = async (data: ProfileValues) => {
    console.log("Form submitted with data:", data);
    reset(); // Reset the form after successful submission
  };
  return (
    <Box p="2" mb="3">
      <Container size="1">
        <Heading size="6" as="h2">
          Controlled Form
        </Heading>
        {/* // The FormProvider component is used to provide the form context to all child components, including controlled form fields like EmailControlledFormField. */}
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <Flex direction="column" gap="3" m="3">
              <div>
                {/* why do we need Controller here?
              // The Controller component is used to wrap controlled components like TextField and integrate them with react-hook-form.
              // It provides the necessary props and state management for the form field, including value, onChange, onBlur, and error handling. */}
                <Controller
                  name="name"
                  control={control}
                  render={({field, fieldState}) => (
                    <>
                      <TextField.Root type="text" radius="large" placeholder="Name" aria-invalid={fieldState.invalid} aria-describedby={fieldState.error ? "name-error" : undefined} value={field.value} onChange={field.onChange} ref={field.ref} onBlur={field.onBlur} required />
                      {fieldState.error && (
                        <p id="name-error" role="alert">
                          {fieldState.error.message}
                        </p>
                      )}
                    </>
                  )}
                />
              </div>
              <EmailControlledFormField />
              <div>
                <Controller
                  name="age"
                  control={control}
                  render={({field, fieldState}) => (
                    <>
                      <TextField.Root type="number" radius="large" placeholder="Age" aria-invalid={fieldState.invalid} aria-describedby={fieldState.error ? "age-error" : undefined} value={Number.isNaN(field.value) ? "" : field.value} onChange={(event) => field.onChange(event.currentTarget.valueAsNumber)} ref={field.ref} onBlur={field.onBlur} required />
                      {fieldState.error && (
                        <p id="age-error" role="alert">
                          {fieldState.error.message}
                        </p>
                      )}
                    </>
                  )}
                />
              </div>
            </Flex>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Spinner />}
              {isSubmitting ? "Saving..." : "Save profile"}
            </Button>
          </form>
        </FormProvider>
      </Container>
    </Box>
  );
};
