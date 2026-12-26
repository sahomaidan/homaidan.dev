import fs from "node:fs";
import path from "node:path";
import { asset } from "@/lib/content";
import Mark from "./Mark";

// Looks for public/sarah.jpg (or .png, .webp) when the site is built. Until
// there is one, the <H/> mark fills the frame.
function portrait() {
  return ["jpg", "jpeg", "png", "webp"]
    .map((ext) => `sarah.${ext}`)
    .find((file) => fs.existsSync(path.join(process.cwd(), "public", file)));
}

export default function Portrait({ tone }: { tone: "blue" | "red" }) {
  const file = portrait();
  return (
    <div className={`portrait portrait-${tone}`}>
      <div className="portrait-frame">
        {file ? <img src={asset(`/${file}`)} alt="Sarah Homaidan" /> : <Mark />}
      </div>
    </div>
  );
}
