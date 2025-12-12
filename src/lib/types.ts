export type Position = { x: number; y: number };

export type ItemType = 'note' | 'photo' | 'evidence';

export type BoardItemData = {
  id: string;
  type: ItemType;
  content: string; // text for note, url for photo/evidence
  x: number;
  y: number;
  rotation: number;
  zIndex: number;
};

export type Connection = {
  id: string;
  from: string; // Item ID
  to: string;   // Item ID
};
