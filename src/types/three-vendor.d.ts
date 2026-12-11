declare module "@/lib/three/three.module.min.js" {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const THREE: any;
  export = THREE;
}

declare module "@/lib/three/RoomEnvironment.js" {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export class RoomEnvironment {
    constructor();
    dispose?: () => void;
  }
}
