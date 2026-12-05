import type { Room } from "@/interface/Ivr";

export interface AdminTourModalProps {
  open: boolean;
  onClose: () => void;
  rooms: Record<string, Room>;
  currentRoomId: string;
  onSelectRoom: (roomId: string) => void;
  onSaveRooms: (newRooms: Record<string, Room>) => Promise<boolean>;
  onResetDefault: () => Promise<boolean>;
  availableImages: string[];
}
