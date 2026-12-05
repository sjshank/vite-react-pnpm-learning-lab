import {useState} from "react";
import {useProfileForm} from "./hooks";
import {useWatch, Controller, useFieldArray} from "react-hook-form";
import type {DynamicProfileValuesOutput} from "./types";
import {Box, Container, Button, Flex, TextField, Heading, Checkbox} from "@radix-ui/themes";
import {UiButton} from "@learning/ui-kit";

const PROFILE_DATA_KEY = "profileData";

export const ProfileWizard = () => {
  const [step, setStep] = useState<number>(0);
  const {register, control, trigger, handleSubmit, errors} = useProfileForm();

  const values = useWatch({control});
  const {fields, append, remove} = useFieldArray({control, name: "phone"});

  const nextStep = async () => {
    // why trigger ?
    // We use trigger to validate the current step's fields before moving to the next step.
    const valid = await trigger(["name", "email"]);
    if (valid) {
      setStep((prev) => prev + 1);
    }
  };

  const onSubmit = (data: DynamicProfileValuesOutput) => {
    console.log(data);
    sessionStorage.setItem(PROFILE_DATA_KEY, JSON.stringify(data));
  };

  return (
    <Box p="2" mb="3">
      <Container size="1">
        <Heading size="6" as="h2">
          Profile Wizard Component
        </Heading>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex direction="column" gap="3" m="3">
            {step === 0 && (
              <>
                <div>
                  <TextField.Root type="text" radius="large" placeholder="Name" aria-invalid={!!errors.name} {...register("name")} required />
                </div>
                <div>
                  <TextField.Root type="email" radius="large" placeholder="Email" aria-invalid={!!errors.email} {...register("email")} required />
                </div>
                <UiButton
                  props={{
                    type: "button",
                    onClick: nextStep,
                  }}
                >
                  Next
                </UiButton>
              </>
            )}
            {step === 1 && (
              <>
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
                {values.hasAge && (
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
                <button type="button" onClick={() => setStep(0)}>
                  Back
                </button>
              </>
            )}
            {step === 1 && <button type="submit">Save Profile</button>}
          </Flex>
        </form>
      </Container>
    </Box>
  );
};
