import {mountRootParcel} from "single-spa";
import Parcel from "single-spa-react/parcel";

const parcelName = "@learning/user-summary";
const loadParcel = () => import(parcelName);

export const UserSummaryWidget = () => {
  // use parcel to embed independently manages widget inside another application
  // here we are embedding the user summary widget and passing the userName prop
  return (
    // It's a imprevative way to embed a widget inside another application using single-spa parcels.
    // @learnning/apps-web controls when the parcel mounts and unmounts
    <Parcel
      config={loadParcel}
      mountParcel={mountRootParcel}
      userName="Saurabh"
      handleError={(error: Error) => {
        console.error("Failed to load user summary:", error);
      }}
    />
  );
};
