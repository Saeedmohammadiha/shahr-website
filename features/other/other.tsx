import {
  site,
} from "../../app/site";
import {
  Typography,
} from "../../components/primitives/typography";

export function OtherContent() {
  return (
    <div className={"landing-part landing-width pt-4 pb-8 md:pt-2.5"}>
      <Typography as={"h2"} className={"mb-5 md:text-[2rem]"} variant={"heading"}>{site.name}</Typography>
      <Typography as={"p"} variant={"lead"}>{site.description}</Typography>
    </div>
  );
}
