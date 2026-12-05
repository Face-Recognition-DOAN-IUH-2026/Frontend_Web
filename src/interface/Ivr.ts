export interface NavigationArrowData {
  id: string;
  position: [number, number, number]; // [x, y, z] coordinate in 3D space
  rotation: number; // Z-axis rotation angle to align the floor arrow direction (degrees)
  targetRoomId: string; // Destination room ID
  label: string; // Destination room display name
  previewUrl: string; // Destination room thumbnail preview image URL
}

export interface Room {
  id: string;
  name: string;
  imageUrl: string; // Path to the 360-degree panorama image
  defaultRotation?: [number, number, number]; // Pitch, yaw, roll rotation when entering
  navigationArrows: NavigationArrowData[];
  leftRoomId?: string;  // ID of the room to transition to when clicking the left arrow on screen edge
  rightRoomId?: string; // ID of the room to transition to when clicking the right arrow on screen edge
}

export interface NavigationArrowProps extends NavigationArrowData {
  onNavigate: (roomId: string) => void;
}

export interface SceneProps {
  room: Room;
  onNavigate: (roomId: string) => void;
  gyroEnabled: boolean;
  resetTrigger: number;
  hotspotsVisible: boolean;
  hideHotspots?: boolean;
}
