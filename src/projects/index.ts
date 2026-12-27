import { bahrainFort } from "./bahrain-fort";
import { easyPick } from "./easypick";
import { pausePoint } from "./pause-point";
import type { Project } from "./types";

// Newest first. Put a new project at the top: the home page, the page addresses
// and the "Next project" links all follow this list.
export const projects: Project[] = [bahrainFort, easyPick, pausePoint];

/** The home page shows this many. All of them are on /projects/. */
export const HOME_PROJECTS = 3;

export const projectName = ({ title, kind }: Project) => `${title} ${kind === "app" ? "application" : "website"}`;
