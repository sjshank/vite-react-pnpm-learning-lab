import {Box, Container, Button, Flex, TextField, Heading, Spinner, Text, Checkbox} from "@radix-ui/themes";
import {Controller, useFieldArray, useWatch} from "react-hook-form";
import {useProfileForm} from "./hooks";
import {useEffect} from "react";

// Profile form component using react-hook-form with Zod validation
export const ProfileForm = () => {
  // useForm hook with Zod resolver for validation
  const {register, handleSubmit, errors, isSubmitting, onSubmit, control, clearErrors, setValue} = useProfileForm();

  const age = useWatch({control, name: "age"});
  const numbers = useWatch({control, name: "phone"});
  const {fields, append, remove} = useFieldArray({control, name: "phone"});
  const hasAge = useWatch({control, name: "hasAge"});

  useEffect(() => {
    if (hasAge) {
      // what is setValue ?
      // The setValue function is used to programmatically set the value of a specific form field and optionally mark it as dirty and trigger validation.
      setValue("age", 10, {
        shouldDirty: true,
        shouldValidate: true,
      });
    } else {
      if (age !== undefined) {
        setValue("age", 0, {
          shouldDirty: true,
          shouldValidate: true,
        });
      }
    }
  }, [hasAge, setValue, age]);

  return (
    <Box p="2" mb="3">
      <Container size="1">
        <Heading size="6" as="h2">
          Profile Form
        </Heading>
        {errors.root && errors.root.type === "server" && (
          <Text role="alert" color="red">
            {errors.root.message}
          </Text>
        )}
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Flex direction="column" gap="3" m="3">
            <div>
              <TextField.Root type="text" radius="large" placeholder="Name" aria-invalid={!!errors.name} {...register("name")} required />
            </div>
            <div>
              <TextField.Root type="email" radius="large" placeholder="Email" aria-invalid={!!errors.email} {...register("email")} required />
              {errors.email && (
                <p style={{display: "flex", flexDirection: "row", gap: "5px"}}>
                  <span>{errors.email && <Text color="red">{errors.email.message}</Text>}</span>
                  <span onClick={() => clearErrors("age")}>Click to Clear</span>
                </p>
              )}
            </div>
            <div>
              {/* Checkbox for "Has Age" field. When checked, the age input field will be displayed. */}
              {/* Why we used controller here is because Checkbox is a controlled component and we need to manage its state with react-hook-form. */}
              <Controller
                control={control}
                name="hasAge"
                render={({field}) => (
                  <>
                    <Checkbox title="Toggle Age" checked={field.value ?? false} onCheckedChange={(checked) => field.onChange(checked === true)} onBlur={field.onBlur} ref={field.ref} />
                    <span>Toggle Age</span>
                  </>
                )}
              />
            </div>
            {hasAge && (
              <div>
                <TextField.Root type="number" radius="large" placeholder="Age" aria-invalid={!!errors.age} {...register("age", {valueAsNumber: true})} required />
              </div>
            )}

            {fields.map((field, index) => (
              <Box as="div" style={{display: "flex", alignItems: "center", gap: "4px", width: "100%"}} flexGrow={"1"} key={field.id}>
                <TextField.Root style={{width: "100%"}} type="text" radius="large" placeholder="Phone" aria-invalid={!!errors.phone?.[index]?.number} {...register(`phone.${index}.number` as const)} required />
                <Button type="button" onClick={() => remove(index)}>
                  Remove
                </Button>
              </Box>
            ))}
            <Button type="button" onClick={() => append({number: ""})}>
              Add Phone
            </Button>
          </Flex>

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <Spinner />}
            {isSubmitting ? "Saving..." : "Save profile"}
          </Button>
        </form>
        <Box m="2" style={{display: "flex", flexDirection: "column", gap: "4px"}}>
          <Text>Current age: {Number.isNaN(age) ? "" : (age ?? "")}</Text>
          <Text>Total phone numbers : {numbers.length}</Text>
        </Box>
      </Container>
    </Box>
  );
};
