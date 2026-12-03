import {UiButton} from "@learning/ui-kit";
import {Box} from "@radix-ui/themes";
import {useAuth} from "@learning/shared/context";

export const Tasks = () => {
  const {isLoggedIn, logout} = useAuth();
  return (
    <Box m="4">
      <UiButton props={{type: "button", onClick: () => logout()}}>Button from Remote Task - Toggle Logged In: {isLoggedIn.toString()}</UiButton>
    </Box>
  );
};
