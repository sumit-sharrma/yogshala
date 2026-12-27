import type { Course } from "@/data/courses";

const limb = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Front view: legs open from a straight line into a straddle. */
function Handstand() {
  return (
    <g className="pose-sway" style={{ transformOrigin: "200px 280px" }}>
      <path {...limb} strokeWidth={13} d="M176 274 L182 206 M224 274 L218 206" />
      <circle cx={200} cy={236} r={15} fill="currentColor" />
      <path
        d="M176 208 Q200 198 224 208 L216 158 L219 132 Q200 122 181 132 L184 158 Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth={6}
        strokeLinejoin="round"
      />
      <g className="pose-straddle-left" style={{ transformOrigin: "190px 134px" }}>
        <path {...limb} strokeWidth={17} d="M190 134 L189 84" />
        <path {...limb} strokeWidth={12} d="M189 84 L189 34 L186 22" />
      </g>
      <g className="pose-straddle-right" style={{ transformOrigin: "210px 134px" }}>
        <path {...limb} strokeWidth={17} d="M210 134 L211 84" />
        <path {...limb} strokeWidth={12} d="M211 84 L211 34 L214 22" />
      </g>
    </g>
  );
}

/** Side view: from sitting with feet down, legs straighten into boat pose. */
function Boat() {
  return (
    <g transform="translate(0 5)">
      <g className="pose-boat-thigh" style={{ transformOrigin: "192px 262px" }}>
        <path {...limb} strokeWidth={19} d="M192 262 L254 218" />
        <g className="pose-boat-shin" style={{ transformOrigin: "254px 218px" }}>
          <path {...limb} strokeWidth={13} d="M254 218 L318 172 L330 160" />
        </g>
      </g>
      <g className="pose-boat-torso" style={{ transformOrigin: "192px 262px" }}>
        <path {...limb} strokeWidth={27} d="M190 260 Q160 236 143 190" />
        <path {...limb} strokeWidth={11} d="M143 188 L134 164" />
        <circle cx={129} cy={152} r={17} fill="currentColor" />
        <path {...limb} strokeWidth={11} d="M143 188 L196 200 L246 192" />
      </g>
    </g>
  );
}

/** Side view: from all fours, opposite arm and leg reach out into bird dog. */
function BirdDog() {
  return (
    <>
      <path {...limb} strokeWidth={12} d="M146 206 L148 274 L138 275" />
      <path {...limb} strokeWidth={18} d="M250 206 L250 270" />
      <path {...limb} strokeWidth={12} d="M250 272 L312 274" />
      <path {...limb} strokeWidth={28} d="M150 204 Q200 212 248 202" />
      <circle cx={110} cy={209} r={17} fill="currentColor" />
      <path {...limb} strokeWidth={12} d="M146 204 L122 207" />
      <g className="pose-reach-arm" style={{ transformOrigin: "146px 202px" }}>
        <path {...limb} strokeWidth={12} d="M146 202 L106.5 187.6" />
        <g className="pose-reach-forearm" style={{ transformOrigin: "106.5px 187.6px" }}>
          <path {...limb} strokeWidth={11} d="M106.5 187.6 L67.4 175.3" />
        </g>
      </g>
      <g className="pose-reach-thigh" style={{ transformOrigin: "250px 202px" }}>
        <path {...limb} strokeWidth={18} d="M250 202 L317 192" />
        <g className="pose-reach-shin" style={{ transformOrigin: "317px 192px" }}>
          <path {...limb} strokeWidth={12} d="M317 192 L378 183" />
        </g>
      </g>
    </>
  );
}

const poses = { handstand: Handstand, boat: Boat, "bird-dog": BirdDog };

type Props = {
  pose: Course["pose"];
  /** "always" loops the movement; "hover" eases into the pose while a parent `group` is hovered. */
  animate: "always" | "hover";
  className?: string;
};

export default function PoseScene({ pose, animate, className = "" }: Props) {
  const Pose = poses[pose];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 290"
      className={`${animate === "always" ? "pose-live" : "pose-hover"} ${className}`}
    >
      <circle cx={200} cy={150} r={118} className="fill-clay-600" />
      <path d="M20 281 H380" className="stroke-pine-100/40" strokeWidth={2} strokeLinecap="round" />
      <g className="text-paper">
        <Pose />
      </g>
    </svg>
  );
}
