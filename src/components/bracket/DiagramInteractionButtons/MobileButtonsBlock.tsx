import { ClearButton } from "./ClearButton";
import { RandomButton } from "./RandomButton";

export const MobileButtonsBlock = () => {
  return (
    <div className="grid grid-cols-2 gap-2 p-2">
      <RandomButton />
      {/*<FavsButton />*/}
      <ClearButton />
    </div>
  );
};