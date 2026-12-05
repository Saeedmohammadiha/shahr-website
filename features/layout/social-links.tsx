import {
  PopoverPopup, PopoverPortal, PopoverPositioner, PopoverRoot, PopoverTitle,
} from "../../components/primitives/popover";
import {
  SocialLinksList,
} from "./social-links-list";
import {
  SocialLinksTrigger,
} from "./social-links-trigger";

export function SocialLinks() {
  return (
    <PopoverRoot>
      <SocialLinksTrigger />
      <PopoverPortal>
        <PopoverPositioner className={"z-30"} sideOffset={10}>
          <PopoverPopup initialFocus={false}>
            <PopoverTitle className={"sr-only"}>{"پیوندها"}</PopoverTitle>
            <SocialLinksList />
          </PopoverPopup>
        </PopoverPositioner>
      </PopoverPortal>
    </PopoverRoot>
  );
}
