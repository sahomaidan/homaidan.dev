import { bahrainFort } from "./bahrain-fort";
import { easyPick } from "./easypick";
import { pausePoint } from "./pause-point";
import type { Project } from "./types";

// Newest first. Put a new project at the top: the home page, the page addresses
// and the "Next project" links all follow this list.
export const projects: Project[] = [bahrainFort, easyPick, pausePoint];
